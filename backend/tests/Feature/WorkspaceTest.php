<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Workspace;
use App\Models\WorkspaceUser;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class WorkspaceTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_create_workspace(): void
    {
        $user = User::factory()->create();

        Sanctum::actingAs($user);

        $response = $this->postJson('/api/workspaces', [
            'name' => 'Test Workspace',
        ]);

        $response->assertStatus(201);

        $this->assertDatabaseHas('workspaces', [
            'name' => 'Test Workspace',
            'owner_id' => $user->id,
        ]);

        $workspace = Workspace::where('name', 'Test Workspace')->first();

        $this->assertDatabaseHas('workspace_user', [
            'workspace_id' => $workspace->id,
            'user_id' => $user->id,
        ]);
    }

    public function test_user_cannot_create_duplicate_workspace_name(): void
    {
        $user = User::factory()->create();

        Sanctum::actingAs($user);

        $this->postJson('/api/workspaces', [
            'name' => 'My Workspace',
        ])->assertStatus(201);

        $this->postJson('/api/workspaces', [
            'name' => 'My Workspace',
        ])->assertStatus(409);

        $this->assertDatabaseCount('workspaces', 1);
    }

    public function test_non_member_cannot_view_workspace(): void
    {
        $owner = User::factory()->create();
        $otherUser = User::factory()->create();

        $workspace = Workspace::create([
            'name' => 'Private Workspace',
            'owner_id' => $owner->id,
        ]);

        WorkspaceUser::create([
            'workspace_id' => $workspace->id,
            'user_id' => $owner->id,
        ]);

        Sanctum::actingAs($otherUser);

        $this->getJson("/api/workspaces/{$workspace->id}")
            ->assertStatus(403);
    }

    public function test_only_owner_can_view_workspace_members(): void
    {
        $owner = User::factory()->create();
        $member = User::factory()->create();

        $workspace = Workspace::create([
            'name' => 'Team Workspace',
            'owner_id' => $owner->id,
        ]);

        WorkspaceUser::create([
            'workspace_id' => $workspace->id,
            'user_id' => $owner->id,
        ]);

        WorkspaceUser::create([
            'workspace_id' => $workspace->id,
            'user_id' => $member->id,
        ]);

        Sanctum::actingAs($member);

        $this->getJson("/api/workspaces/{$workspace->id}/members")
            ->assertStatus(403);

        Sanctum::actingAs($owner);

        $this->getJson("/api/workspaces/{$workspace->id}/members")
            ->assertStatus(200)
            ->assertJsonCount(2, 'data');
    }

    public function test_guest_cannot_create_workspace(): void
    {
        $this->postJson('/api/workspaces', [
            'name' => 'Guest Workspace',
        ])->assertStatus(401);
    }
}
