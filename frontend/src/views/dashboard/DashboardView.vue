<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { useWorkspaceStore } from '@/stores/workspace.store'

import WelcomeBanner from '@/components/WelcomeBanner.vue'
import StatCard from '@/components/StatCard.vue'
import QuickActions from '@/components/QuickActions.vue'
import WorkspaceCard from '@/components/WorkspaceCard.vue'

const router = useRouter()
const authStore = useAuthStore()
const workspaceStore = useWorkspaceStore()
const { workspaces, totalWorkspaces, isLoading, error } = storeToRefs(workspaceStore)

const userName = computed(() => authStore.user?.name || 'Guest')
const currentUserId = computed(() => authStore.user?.id ?? null)

const ownedWorkspaces = computed(() => workspaces.value.filter(
  workspace => workspace.owner_id === currentUserId.value,
).length)

const joinedWorkspaces = computed(() => workspaces.value.filter(
  workspace => currentUserId.value !== null && workspace.owner_id !== currentUserId.value,
).length)

const variants = ['violet', 'blue', 'purple', 'pink'] as const
const recentWorkspaces = computed(() => [...workspaces.value]
  .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
  .slice(0, 3)
  .map(workspace => ({
    id: workspace.id,
    name: workspace.name,
    role: workspace.owner_id === currentUserId.value ? 'owner' as const : 'member' as const,
    variant: variants[Math.abs(workspace.id - 1) % variants.length] ?? 'violet',
  })))

onMounted(() => {
  void workspaceStore.fetchWorkspaces()
})

function handleExploreWorkspaces(): void {
  void router.push({ name: 'workspaces' })
}

function handleCreateWorkspace(): void {
  handleExploreWorkspaces()
}

function handleAcceptInvitation(): void {
  void router.push({ name: 'received-invitations' })
}

function handleOpenWorkspace(): void {
  handleExploreWorkspaces()
}
</script>

<template>

  <div class="dashboard-view">

    <!-- ========================================
         Welcome Banner
    ========================================= -->

    <WelcomeBanner
      :user-name="userName"
      @create-workspace="handleCreateWorkspace"
      @explore-workspaces="handleExploreWorkspaces"
    />


    <!-- ========================================
         Workspace Statistics
    ========================================= -->

    <section
      class="statistics-grid"
      aria-label="Workspace statistics"
    >

      <p v-if="isLoading" role="status">Loading statistics...</p>
      <p v-else-if="error" role="alert">Statistics unavailable.</p>
      <template v-else>
      <StatCard
        title="Total Workspaces"
        :value="totalWorkspaces"
        :total="totalWorkspaces"
        icon="layers"
        variant="violet"
      />

      <StatCard
        title="Owned Workspaces"
        :value="ownedWorkspaces"
        :total="totalWorkspaces"
        icon="crown"
        variant="blue"
      />

      <StatCard
        title="Joined Workspaces"
        :value="joinedWorkspaces"
        :total="totalWorkspaces"
        icon="users"
        variant="purple"
      />

          </template>
    </section>


    <!-- ========================================
         Quick Actions
    ========================================= -->

    <QuickActions
      @create-workspace="handleCreateWorkspace"
      @accept-invitation="handleAcceptInvitation"
    />


    <!-- ========================================
         Your Workspaces
    ========================================= -->

    <section class="workspaces-section">

      <!-- Ambient Lighting -->

      <div
        class="workspaces-glow"
        aria-hidden="true"
      ></div>

      <!-- Section Header -->

      <div class="workspaces-header">

        <div class="workspaces-heading">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="workspaces-section-icon"
            aria-hidden="true"
          >

            <path d="m12 3 9 5-9 5-9-5 9-5Z" />

            <path d="m3 12 9 5 9-5" />

            <path d="m3 16 9 5 9-5" />

          </svg>

          <h2 class="workspaces-title">

            Your Workspaces

          </h2>

        </div>

        <!-- View All Button -->

        <button
          type="button"
          class="view-all-button"
          @click="handleExploreWorkspaces"
        >

          <span>View All</span>

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >

            <path d="M4 12h16M14 6l6 6-6 6" />

          </svg>

        </button>

      </div>

      <div v-if="isLoading" class="workspaces-empty" role="status">
        <p>Loading workspaces...</p>
      </div>
      <div v-else-if="error" class="workspaces-empty" role="alert">
        <p>{{ error }}</p>
        <button type="button" class="view-all-button" @click="workspaceStore.fetchWorkspaces()">Try Again</button>
      </div>

      <!-- Workspace Cards -->

      <div
        v-else-if="recentWorkspaces.length"
        class="workspaces-grid"
      >

        <WorkspaceCard
          v-for="workspace in recentWorkspaces"
          :key="workspace.id"
          :id="workspace.id"
          :name="workspace.name"
          :role="workspace.role"
          :variant="workspace.variant"
          @open="handleOpenWorkspace"
        />

      </div>

      <!-- Empty State -->

      <div
        v-else
        class="workspaces-empty"
      >

        <p>No workspaces yet.</p>

        <button
          type="button"
          class="view-all-button"
          @click="handleCreateWorkspace"
        >

          Create your first workspace

        </button>

      </div>

    </section>

  </div>

</template>

<style scoped>

/* ========================================
   Dashboard View
======================================== */

.dashboard-view {
  display: flex;
  flex-direction: column;

  gap: 12px;

  width: 100%;
  min-width: 0;
}


/* ========================================
   Statistics Grid
======================================== */

.statistics-grid {
  display: grid;

  grid-template-columns:
    repeat(3, minmax(0, 1fr));

  gap: 14px;
}


/* ========================================
   Workspaces Section
======================================== */

.workspaces-section {
  position: relative;
  isolation: isolate;

  min-width: 0;

  padding: 12px 16px;

  overflow: hidden;

  border: 1px solid rgb(255 255 255 / 95%);
  border-radius: 16px;

  background:
    radial-gradient(
      ellipse at 0% 0%,
      rgb(255 255 255 / 95%),
      transparent 70%
    ),
    linear-gradient(
      135deg,
      rgb(250 251 255 / 85%),
      rgb(238 240 255 / 65%)
    );

  backdrop-filter: blur(20px);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 95%),
    0 6px 20px rgb(79 70 229 / 8%),
    0 2px 5px rgb(79 70 229 / 4%);
}


/* ========================================
   Ambient Lighting
======================================== */

.workspaces-glow {
  position: absolute;
  z-index: -1;

  right: -80px;
  bottom: -130px;

  width: 400px;
  height: 280px;

  border-radius: 50%;

  background: radial-gradient(
    ellipse,
    rgb(129 140 248 / 20%),
    transparent 72%
  );

  filter: blur(30px);

  pointer-events: none;
}


/* ========================================
   Workspaces Header
======================================== */

.workspaces-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 12px;

  margin-bottom: 10px;
}

.workspaces-heading {
  display: flex;
  align-items: center;

  gap: 8px;

  min-width: 0;
}

.workspaces-section-icon {
  width: 22px;
  height: 22px;

  flex-shrink: 0;

  color: #4f46e5;

  filter:
    drop-shadow(0 2px 5px rgb(99 102 241 / 25%));
}

.workspaces-title {
  margin: 0;

  color: #172554;

  font-size: 15px;
  font-weight: 700;

  letter-spacing: -.025em;
}


/* ========================================
   View All Button
======================================== */

.view-all-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 6px;

  flex-shrink: 0;

  min-height: 28px;

  padding: 4px 8px;

  border-radius: 7px;

  color: #4f46e5;

  font-size: 11px;
  font-weight: 700;

  transition:
    background 250ms ease,
    color 250ms ease;
}

.view-all-button svg {
  width: 15px;
  height: 15px;

  transition: transform 250ms ease;
}

.view-all-button:hover {
  background: rgb(99 102 241 / 8%);

  color: #4338ca;
}

.view-all-button:hover svg {
  transform: translateX(3px);
}

.view-all-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}


/* ========================================
   Workspaces Grid
======================================== */

.workspaces-grid {
  display: grid;

  grid-template-columns:
    repeat(3, minmax(0, 1fr));

  gap: 12px;
}


/* ========================================
   Empty State
======================================== */

.workspaces-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 8px;

  min-height: 100px;

  color: var(--color-muted);

  font-size: 13px;
}


/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .workspaces-section {
  border-color: rgb(129 140 248 / 20%);

  background: linear-gradient(
    135deg,
    #202a48,
    #151d35
  );

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 6%),
    0 6px 20px rgb(0 0 0 / 20%);
}

:global([data-theme='dark']) .workspaces-title {
  color: #e0e7ff;
}

:global([data-theme='dark']) .workspaces-section-icon {
  color: #a5b4fc;
}

:global([data-theme='dark']) .view-all-button {
  color: #a5b4fc;
}

:global([data-theme='dark']) .view-all-button:hover {
  background: rgb(129 140 248 / 12%);
}


/* ========================================
   Compact Desktop
======================================== */

@media (min-width: 1024px) and (max-height: 900px) {

  .workspaces-section {
    padding: 10px 14px;
  }

  .workspaces-header {
    margin-bottom: 8px;
  }

}


/* ========================================
   Responsive
======================================== */

@media (min-width: 1024px) and (max-width: 1250px) {

  .workspaces-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

}

@media (max-width: 900px) {

  .statistics-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

  .workspaces-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

}

@media (max-width: 640px) {

  .dashboard-view {
    gap: 12px;
  }

  .statistics-grid {
    grid-template-columns: 1fr;

    gap: 12px;
  }

  .workspaces-section {
    padding: 12px;
  }

  .workspaces-grid {
    gap: 10px;
  }

}

@media (max-width: 420px) {

  .workspaces-grid {
    grid-template-columns: 1fr;
  }

}


/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .view-all-button,
  .view-all-button svg {
    transition: none;
  }

  .view-all-button:hover svg {
    transform: none;
  }

}

</style>