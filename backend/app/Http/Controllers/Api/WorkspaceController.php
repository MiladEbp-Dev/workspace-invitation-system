<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Workspace;
use App\Models\WorkspaceUser;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class WorkspaceController extends Controller
{
    public function index(Request $request): JsonResponse{
        $workspaces = Workspace::with('owner:id,name,email')
            ->whereHas('users', function ($query) use ($request) {
                $query->where('users.id', $request->user()->id);
            })
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'message' => $workspaces->isEmpty()
                ? 'No workspaces found.'
                : 'Workspaces retrieved successfully.',
            'data' => $workspaces,
        ], 200);
    }


    public function store(Request $request): JsonResponse{
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
        ]);

        $exists = Workspace::where('owner_id', $request->user()->id)
            ->where('name', $validated['name'])
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'You already have a workspace with this name.',
            ], 409);
        }

        $workspace = DB::transaction(function () use ($request, $validated) {

            $workspace = Workspace::create([
                'name' => $validated['name'],
                'owner_id' => $request->user()->id,
            ]);

            // The creator automatically becomes a member.
            WorkspaceUser::create([
                'workspace_id' => $workspace->id,
                'user_id' => $request->user()->id,
            ]);

            return $workspace;
        });

        return response()->json([
            'message' => 'Workspace created successfully.',
            'data' => $workspace,
        ], 201);
    }


    public function show(Request $request, Workspace $workspace): JsonResponse{
        $isMember = WorkspaceUser::where('workspace_id', $workspace->id)
            ->where('user_id', $request->user()->id)
            ->exists();

        if (!$isMember) {
            return response()->json([
                'message' => 'You do not have access to this workspace.',
            ], 403);
        }

        $workspace->load('owner:id,name,email');

        return response()->json([
            'data' => $workspace,
        ], 200);
    }

    public function members(Request $request, Workspace $workspace): JsonResponse{
        if ($workspace->owner_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Only the workspace owner can view members.',
            ], 403);
        }

        $members = WorkspaceUser::with('user:id,name,email')
            ->where('workspace_id', $workspace->id)
            ->get()
            ->map(function ($member) use ($workspace) {
                return [
                    'id' => $member->user->id,
                    'name' => $member->user->name,
                    'email' => $member->user->email,
                    'role' => $member->user_id == $workspace->owner_id
                        ? 'owner'
                        : 'member',
                ];
            });

        return response()->json([
            'data' => $members,
        ], 200);
    }
}
