<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Workspace;
use App\Models\WorkspaceUser;
use App\Models\WorkspaceInvitation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class WorkspaceInvitationTest extends TestCase
{
    use RefreshDatabase;

    private function createWorkspace(User $owner): Workspace
    {
        $workspace = Workspace::create([
            'name' => 'Test Workspace',
            'owner_id' => $owner->id,
        ]);

        WorkspaceUser::create([
            'workspace_id' => $workspace->id,
            'user_id' => $owner->id,
        ]);

        return $workspace;
    }

    private function createInvitation(
        Workspace $workspace,
        User $owner,
        User $invitedUser,
        ?string $expiresAt = null
    ): array {
        $token = bin2hex(random_bytes(32));

        $invitation = WorkspaceInvitation::create([
            'workspace_id' => $workspace->id,
            'invited_user_id' => $invitedUser->id,
            'invited_by' => $owner->id,
            'token_hash' => hash('sha256', $token),
            'status' => 'pending',
            'expires_at' => $expiresAt ?? now()->addHours(24),
        ]);

        return [$invitation, $token];
    }

    public function test_owner_can_create_invitation(): void
    {
        $owner = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        Sanctum::actingAs($owner);

        $response = $this->postJson(
            "/api/workspaces/{$workspace->id}/invitations",
            ['email' => $invitedUser->email]
        );

        $response->assertStatus(201)
            ->assertJsonPath('data.invited_user.id', $invitedUser->id)
            ->assertJsonPath('data.status', 'pending')
            ->assertJsonStructure(['data' => ['token']]);

        $this->assertDatabaseHas('workspace_invitations', [
            'workspace_id' => $workspace->id,
            'invited_user_id' => $invitedUser->id,
            'status' => 'pending',
        ]);
    }

    public function test_non_owner_cannot_create_invitation(): void
    {
        $owner = User::factory()->create();
        $otherUser = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        Sanctum::actingAs($otherUser);

        $this->postJson(
            "/api/workspaces/{$workspace->id}/invitations",
            ['email' => $invitedUser->email]
        )->assertStatus(403);

        $this->assertDatabaseCount('workspace_invitations', 0);
    }

    public function test_owner_cannot_invite_existing_member(): void
    {
        $owner = User::factory()->create();
        $member = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        WorkspaceUser::create([
            'workspace_id' => $workspace->id,
            'user_id' => $member->id,
        ]);

        Sanctum::actingAs($owner);

        $this->postJson(
            "/api/workspaces/{$workspace->id}/invitations",
            ['email' => $member->email]
        )->assertStatus(409);
    }

    public function test_duplicate_active_invitation_is_rejected(): void
    {
        $owner = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        Sanctum::actingAs($owner);

        $url = "/api/workspaces/{$workspace->id}/invitations";

        $this->postJson($url, [
            'email' => $invitedUser->email,
        ])->assertStatus(201);

        $this->postJson($url, [
            'email' => $invitedUser->email,
        ])->assertStatus(409);

        $this->assertDatabaseCount('workspace_invitations', 1);
    }

    public function test_only_invited_user_can_accept_invitation(): void
    {
        $owner = User::factory()->create();
        $invitedUser = User::factory()->create();
        $otherUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        [$invitation, $token] = $this->createInvitation(
            $workspace,
            $owner,
            $invitedUser
        );

        Sanctum::actingAs($otherUser);

        $this->postJson('/api/invitations/accept', [
            'token' => $token,
        ])->assertStatus(404);

        $this->assertDatabaseMissing('workspace_user', [
            'workspace_id' => $workspace->id,
            'user_id' => $otherUser->id,
        ]);

        $this->assertDatabaseHas('workspace_invitations', [
            'id' => $invitation->id,
            'status' => 'pending',
        ]);
    }

    public function test_invited_user_can_accept_invitation(): void
    {
        $owner = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        [$invitation, $token] = $this->createInvitation(
            $workspace,
            $owner,
            $invitedUser
        );

        Sanctum::actingAs($invitedUser);

        $this->postJson('/api/invitations/accept', [
            'token' => $token,
        ])->assertStatus(200)
            ->assertJsonPath('data.workspace_id', $workspace->id);

        $this->assertDatabaseHas('workspace_user', [
            'workspace_id' => $workspace->id,
            'user_id' => $invitedUser->id,
        ]);

        $this->assertDatabaseHas('workspace_invitations', [
            'id' => $invitation->id,
            'status' => 'accepted',
        ]);

        $this->assertNotNull($invitation->fresh()->accepted_at);
    }

    public function test_invitation_cannot_be_accepted_twice(): void
    {
        $owner = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        [$invitation, $token] = $this->createInvitation(
            $workspace,
            $owner,
            $invitedUser
        );

        Sanctum::actingAs($invitedUser);

        $this->postJson('/api/invitations/accept', [
            'token' => $token,
        ])->assertStatus(200);

        $this->postJson('/api/invitations/accept', [
            'token' => $token,
        ])->assertStatus(409);

        $this->assertDatabaseCount('workspace_user', 2);
    }

    public function test_owner_can_revoke_pending_invitation(): void
    {
        $owner = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        [$invitation, $token] = $this->createInvitation(
            $workspace,
            $owner,
            $invitedUser
        );

        Sanctum::actingAs($owner);

        $this->deleteJson(
            "/api/workspaces/{$workspace->id}/invitations/{$invitation->id}"
        )->assertStatus(200);

        $this->assertDatabaseHas('workspace_invitations', [
            'id' => $invitation->id,
            'status' => 'revoked',
        ]);

        $this->assertNotNull($invitation->fresh()->revoked_at);
    }

    public function test_non_owner_cannot_revoke_invitation(): void
    {
        $owner = User::factory()->create();
        $otherUser = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        [$invitation, $token] = $this->createInvitation(
            $workspace,
            $owner,
            $invitedUser
        );

        Sanctum::actingAs($otherUser);

        $this->deleteJson(
            "/api/workspaces/{$workspace->id}/invitations/{$invitation->id}"
        )->assertStatus(403);

        $this->assertDatabaseHas('workspace_invitations', [
            'id' => $invitation->id,
            'status' => 'pending',
        ]);
    }

    public function test_revoked_invitation_cannot_be_accepted(): void
    {
        $owner = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        [$invitation, $token] = $this->createInvitation(
            $workspace,
            $owner,
            $invitedUser
        );

        $invitation->update([
            'status' => 'revoked',
            'revoked_at' => now(),
        ]);

        Sanctum::actingAs($invitedUser);

        $this->postJson('/api/invitations/accept', [
            'token' => $token,
        ])->assertStatus(409);

        $this->assertDatabaseMissing('workspace_user', [
            'workspace_id' => $workspace->id,
            'user_id' => $invitedUser->id,
        ]);
    }

    public function test_expired_invitation_cannot_be_accepted(): void
    {
        $owner = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        [$invitation, $token] = $this->createInvitation(
            $workspace,
            $owner,
            $invitedUser,
            now()->subMinute()->toDateTimeString()
        );

        Sanctum::actingAs($invitedUser);

        $this->postJson('/api/invitations/accept', [
            'token' => $token,
        ])->assertStatus(409)
            ->assertJsonPath('message', 'This invitation has expired.');

        $this->assertDatabaseMissing('workspace_user', [
            'workspace_id' => $workspace->id,
            'user_id' => $invitedUser->id,
        ]);
    }

    public function test_only_owner_can_view_invitations(): void
    {
        $owner = User::factory()->create();
        $otherUser = User::factory()->create();
        $invitedUser = User::factory()->create();

        $workspace = $this->createWorkspace($owner);

        $this->createInvitation(
            $workspace,
            $owner,
            $invitedUser
        );

        Sanctum::actingAs($otherUser);

        $this->getJson(
            "/api/workspaces/{$workspace->id}/invitations"
        )->assertStatus(403);

        Sanctum::actingAs($owner);

        $this->getJson(
            "/api/workspaces/{$workspace->id}/invitations"
        )->assertStatus(200)
            ->assertJsonCount(1, 'data');
    }
}
