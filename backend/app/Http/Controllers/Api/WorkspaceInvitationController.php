<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Workspace;
use App\Models\WorkspaceInvitation;
use App\Models\WorkspaceUser;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;


class WorkspaceInvitationController extends Controller
{

    public function index(Request $request, Workspace $workspace): JsonResponse{
        if ($workspace->owner_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Only the workspace owner can view invitations.',
            ], 403);
        }

        $invitations = WorkspaceInvitation::with('invitedUser:id,name,email')
            ->where('workspace_id', $workspace->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'message' => $invitations->isEmpty()
                ? 'No invitations found for this workspace.'
                : 'Invitations retrieved successfully.',
            'data' => $invitations,
        ], 200);
    }

    public function store(Request $request, Workspace $workspace): JsonResponse{
        if ($workspace->owner_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Only the workspace owner can invite users.',
            ], 403);
        }

        $validated = $request->validate(
            [
                'email' => ['required', 'email', 'exists:users,email'],
            ],
            [
                'email.required' => 'Email address is required.',
                'email.email' => 'Please enter a valid email address.',
                'email.exists' => 'No registered user was found with this email address. Please invite an existing user.',
            ]
        );

        $invitedUser = User::where('email', $validated['email'])
            ->firstOrFail();

        $isMember = WorkspaceUser::where('workspace_id', $workspace->id)
            ->where('user_id', $invitedUser->id)
            ->exists();

        if ($isMember) {
            return response()->json([
                'message' => 'This user is already a workspace member.',
            ], 409);
        }

        $hasPendingInvitation = WorkspaceInvitation::where(
                'workspace_id',
                $workspace->id
            )
            ->where('invited_user_id', $invitedUser->id)
            ->where('status', 'pending')
            ->where('expires_at', '>', now())
            ->exists();

        if ($hasPendingInvitation) {
            return response()->json([
                'message' => 'This user already has an active invitation.',
            ], 409);
        }

        [$invitation, $token] = DB::transaction(
            function () use ($request, $workspace, $invitedUser) {

                // Create invitation with a temporary unique hash.
                $invitation = WorkspaceInvitation::create([
                    'workspace_id' => $workspace->id,
                    'invited_user_id' => $invitedUser->id,
                    'invited_by' => $request->user()->id,
                    'token_hash' => hash('sha256', random_bytes(32)),
                    'status' => 'pending',
                    'expires_at' => now()->addHours(24),
                ]);

                // Generate a reproducible invitation token.
                $token = $this->generateInvitationToken($invitation);

                // Store only the SHA256 hash of the token.
                $invitation->update([
                    'token_hash' => hash('sha256', $token),
                ]);

                return [$invitation, $token];
            }
        );

        return response()->json([
            'message' => 'Invitation created successfully.',
            'data' => [
                'id' => $invitation->id,
                'workspace_id' => $invitation->workspace_id,
                'invited_user' => [
                    'id' => $invitedUser->id,
                    'name' => $invitedUser->name,
                    'email' => $invitedUser->email,
                ],
                'status' => $invitation->status,
                'expires_at' => $invitation->expires_at,
                'token' => $token,
            ],
        ], 201)->header('Cache-Control', 'no-store');
    }

    public function destroy(Request $request,Workspace $workspace,WorkspaceInvitation $invitation): JsonResponse {
        if ($workspace->owner_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Only the workspace owner can revoke invitations.',
            ], 403);
        }

        if ($invitation->workspace_id !== $workspace->id) {
            return response()->json([
                'message' => 'Invitation not found in this workspace.',
            ], 404);
        }

        $revoked = DB::transaction(function () use ($invitation) {
            $lockedInvitation = WorkspaceInvitation::whereKey($invitation->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($lockedInvitation->status !== 'pending'
                || $lockedInvitation->expires_at->isPast()) {
                return false;
            }

            $lockedInvitation->update([
                'status' => 'revoked',
                'revoked_at' => now(),
            ]);

            return true;
        });

        if (!$revoked) {
            return response()->json([
                'message' => 'Only active pending invitations can be revoked.',
            ], 409);
        }

        return response()->json([
            'message' => 'Invitation revoked successfully.',
        ], 200);
    }



    public function accept(Request $request): JsonResponse{
        $validated = $request->validate([
            'token' => ['required', 'string'],
        ]);

        $tokenHash = hash('sha256', $validated['token']);

        return DB::transaction(function () use ($request, $tokenHash) {

            $invitation = WorkspaceInvitation::where('token_hash', $tokenHash)
                ->where('invited_user_id', $request->user()->id)
                ->lockForUpdate()
                ->first();

            if (!$invitation) {
                return response()->json([
                    'message' => 'Invalid invitation token.',
                ], 404);
            }

            if ($invitation->status !== 'pending') {
                return response()->json([
                    'message' => 'This invitation has already been accepted or revoked.',
                ], 409);
            }

            if ($invitation->expires_at->lessThanOrEqualTo(now())) {
                return response()->json([
                    'message' => 'This invitation has expired.',
                ], 409);
            }

            $isMember = WorkspaceUser::where('workspace_id', $invitation->workspace_id)
                ->where('user_id', $request->user()->id)
                ->exists();

            if ($isMember) {
                return response()->json([
                    'message' => 'You are already a member of this workspace.',
                ], 409);
            }

            WorkspaceUser::create([
                'workspace_id' => $invitation->workspace_id,
                'user_id' => $request->user()->id,
            ]);

            $invitation->update([
                'status' => 'accepted',
                'accepted_at' => now(),
            ]);

            return response()->json([
                'message' => 'Invitation accepted successfully.',
                'data' => [
                    'workspace_id' => $invitation->workspace_id,
                ],
            ], 200);
        });
    }

    public function received(Request $request): JsonResponse{
        $invitations = WorkspaceInvitation::query()
            ->where('invited_user_id', $request->user()->id)
            ->where('status', 'pending')
            ->where('expires_at', '>', now())
            ->with([
                'workspace:id,name,owner_id',
                'workspace.owner:id,name,email',
                'inviter:id,name,email',
            ])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($invitation) {

                // Regenerate the original invitation token.
                $token = $this->generateInvitationToken($invitation);

                // Verify the generated token against the stored hash.
                $isValidToken = hash_equals(
                    $invitation->token_hash,
                    hash('sha256', $token)
                );

                return [
                    'id' => $invitation->id,
                    'workspace_id' => $invitation->workspace_id,
                    'workspace' => $invitation->workspace,
                    'invited_by' => $invitation->inviter,
                    'status' => $invitation->status,
                    'created_at' => $invitation->created_at,
                    'expires_at' => $invitation->expires_at,
                    'token' => $isValidToken ? $token : null,
                ];
            });

        return response()->json([
            'message' => $invitations->isEmpty()
                ? 'No active invitations found.'
                : 'Received invitations retrieved successfully.',
            'data' => $invitations,
        ], 200)->header('Cache-Control', 'no-store');
    }


    private function generateInvitationToken(  WorkspaceInvitation $invitation): string {
        $appKey = config('app.key');

        if (!is_string($appKey) || $appKey === '') {
            throw new \RuntimeException(
                'Application key is not configured.'
            );
        }

        if (str_starts_with($appKey, 'base64:')) {
            $appKey = base64_decode(substr($appKey, 7), true);
        }

        if (!is_string($appKey) || strlen($appKey) < 16) {
            throw new \RuntimeException(
                'Invalid application key.'
            );
        }

        // Derive a dedicated key for invitation tokens.
        $secretKey = hash_hkdf(
            'sha256',
            $appKey,
            32,
            'workspace-invitation-token-v1'
        );

        $identifier = implode(':', [
            $invitation->id,
            $invitation->workspace_id,
            $invitation->invited_user_id,
        ]);

        return hash_hmac('sha256', $identifier, $secretKey);
    }



}
