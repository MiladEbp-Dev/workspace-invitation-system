<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { storeToRefs } from 'pinia'

import { useAuthStore } from '@/stores/auth.store'
import { useWorkspaceStore } from '@/stores/workspace.store'
import type { Workspace } from '@/services/workspace.service'

import WorkspacePageHeader from '@/components/WorkspacePageHeader.vue'
import WorkspaceToolbar from '@/components/WorkspaceToolbar.vue'
import WorkspaceCard from '@/components/WorkspaceCard.vue'
import CreateWorkspaceModal from '@/components/CreateWorkspaceModal.vue'
import WorkspaceDetailsModal from '@/components/WorkspaceDetailsModal.vue'

/* Types */

type WorkspaceFilter = 'all' | 'owned' | 'joined'
type WorkspaceVariant = 'violet' | 'blue' | 'purple' | 'pink'

/* Authentication and Workspace Store */

const authStore = useAuthStore()
const workspaceStore = useWorkspaceStore()

const currentUserId = computed(() => authStore.user?.id ?? null)

const {
  workspaces,
  isLoading,
  error,
  totalWorkspaces,
  isCreating,
  createError,
  workspaceDetails: selectedWorkspace,
  workspaceMembers: selectedWorkspaceMembers,
  isLoadingDetails,
  detailsError,
  isLoadingMembers,
  membersError,
} = storeToRefs(workspaceStore)

/* Toolbar State */

const search = ref<string>('')
const filter = ref<WorkspaceFilter>('all')
const isCreateModalOpen = ref<boolean>(false)

/* Details Modal State */

const isDetailsModalOpen = ref<boolean>(false)
const selectedWorkspaceId = ref<number | null>(null)

const selectedWorkspaceRole = computed<'owner' | 'member'>(() => {
  return selectedWorkspace.value
    ? getWorkspaceRole(selectedWorkspace.value)
    : 'member'
})

/* Workspace Counts */

const ownedWorkspaces = computed(() => {
  return workspaces.value.filter(
    workspace => workspace.owner_id === currentUserId.value,
  ).length
})

const joinedWorkspaces = computed(() => {
  return workspaces.value.filter(
    workspace => workspace.owner_id !== currentUserId.value,
  ).length
})

/* Filtered Workspaces */

const filteredWorkspaces = computed(() => {
  let result = [...workspaces.value]
  const keyword = search.value.trim().toLowerCase()

  if (keyword) {
    result = result.filter(workspace =>
      workspace.name.toLowerCase().includes(keyword),
    )
  }

  if (filter.value === 'owned') {
    result = result.filter(
      workspace => workspace.owner_id === currentUserId.value,
    )
  }

  if (filter.value === 'joined') {
    result = result.filter(
      workspace => workspace.owner_id !== currentUserId.value,
    )
  }

  result.sort((a, b) => {
    return new Date(b.created_at).getTime()
      - new Date(a.created_at).getTime()
  })

  return result
})

/* Workspace Helpers */

const variants: WorkspaceVariant[] = ['violet', 'blue', 'purple', 'pink']

function getWorkspaceVariant(id: number): WorkspaceVariant {
  return variants[Math.abs(id - 1) % variants.length] ?? 'violet'
}

function getWorkspaceRole(workspace: Workspace): 'owner' | 'member' {
  return workspace.owner_id === currentUserId.value ? 'owner' : 'member'
}

/* Actions */

function handleCreateWorkspace(): void {
  if (isCreating.value) return

  createError.value = null
  isCreateModalOpen.value = true
}

async function handleStoreWorkspace(name: string): Promise<void> {
  if (isCreating.value) return

  const success = await workspaceStore.createWorkspace({ name })

  if (success) {
    isCreateModalOpen.value = false
  }
}

function clearCreateError(): void {
  createError.value = null
}

async function handleOpenWorkspace(id: number): Promise<void> {
  if (!workspaces.value.some(item => item.id === id)) return

  workspaceStore.clearWorkspaceDetails()
  selectedWorkspaceId.value = id
  isDetailsModalOpen.value = true

  const success = await workspaceStore.fetchWorkspaceDetails(id)

  if (!success || !isDetailsModalOpen.value ||
      selectedWorkspaceId.value !== id) return

  if (selectedWorkspace.value?.owner_id === currentUserId.value &&
      currentUserId.value !== null) {
    await workspaceStore.fetchWorkspaceMembers(id)
  }
}

function retryWorkspaceDetails(): void {
  if (selectedWorkspaceId.value !== null) {
    void handleOpenWorkspace(selectedWorkspaceId.value)
  }
}

function retryWorkspaceMembers(): void {
  if (isDetailsModalOpen.value &&
      selectedWorkspace.value &&
      currentUserId.value !== null &&
      selectedWorkspace.value.owner_id === currentUserId.value) {
    void workspaceStore.fetchWorkspaceMembers(selectedWorkspace.value.id)
  }
}

watch(isDetailsModalOpen, (open) => {
  if (!open) {
    selectedWorkspaceId.value = null
    workspaceStore.clearWorkspaceDetails()
  }
}, { flush: 'sync' })

onBeforeUnmount(() => {
  workspaceStore.clearWorkspaceDetails()
})

function resetFilters(): void {
  search.value = ''
  filter.value = 'all'
}

onMounted(async () => {
  await workspaceStore.fetchWorkspaces()
})
</script>

<template>

  <div class="workspaces-view">

    <!-- Page Header -->

    <WorkspacePageHeader
      @create-workspace="handleCreateWorkspace"
    />


    <!-- Toolbar -->

    <WorkspaceToolbar
      v-model:search="search"
      v-model:filter="filter"
      :total="totalWorkspaces"
      :owned="ownedWorkspaces"
      :joined="joinedWorkspaces"
    />


    <!-- Loading State -->
    <section v-if="isLoading" class="empty-state" role="status">
      <h2>Loading workspaces...</h2>
      <p>Please wait a moment.</p>
    </section>

    <!-- Error State -->
    <section v-else-if="error" class="empty-state" role="alert">
      <h2>Unable to load workspaces</h2>
      <p>{{ error }}</p>
      <button
        type="button"
        class="empty-button"
        @click="workspaceStore.fetchWorkspaces()"
      >
        Try Again
      </button>
    </section>

    <!-- Workspace Grid -->

    <section
      v-else-if="filteredWorkspaces.length"
      class="workspaces-grid"
      aria-label="Your workspaces"
    >

      <WorkspaceCard
        v-for="workspace in filteredWorkspaces"
        :key="workspace.id"
        :id="workspace.id"
        :name="workspace.name"
        :role="getWorkspaceRole(workspace)"
        :variant="getWorkspaceVariant(workspace.id)"
        :owner-name="workspace.owner.name"
        :created-at="workspace.created_at"
        mode="detailed"
        @open="handleOpenWorkspace"
      />

    </section>


    <!-- Empty State -->

    <section
      v-else
      class="empty-state"
    >

      <div class="empty-icon">

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m12 2 10 5-10 5L2 7l10-5Z" />
          <path d="m2 12 10 5 10-5" />
          <path d="m2 17 10 5 10-5" />
        </svg>

      </div>

      <h2>

        {{
          totalWorkspaces === 0
            ? 'No workspaces yet'
            : 'No matching workspaces'
        }}

      </h2>

      <p>

        {{
          totalWorkspaces === 0
            ? 'Create your first workspace to get started.'
            : 'Try a different search or reset your filters.'
        }}

      </p>

      <button
        type="button"
        class="empty-button"
        @click="
          totalWorkspaces === 0
            ? handleCreateWorkspace()
            : resetFilters()
        "
      >

        {{
          totalWorkspaces === 0
            ? 'Create Workspace'
            : 'Reset Filters'
        }}

      </button>

    </section>

    <!-- Create Workspace Modal -->

    <CreateWorkspaceModal
      v-model="isCreateModalOpen"
      :is-creating="isCreating"
      :server-error="createError"
      @create="handleStoreWorkspace"
      @clear-error="clearCreateError"
    />

    <!-- Workspace Details Modal -->

    <WorkspaceDetailsModal
      v-model="isDetailsModalOpen"
      :workspace="selectedWorkspace"
      :role="selectedWorkspaceRole"
      :members="selectedWorkspaceMembers"
      :is-loading-details="isLoadingDetails"
      :details-error="detailsError"
      :is-loading-members="isLoadingMembers"
      :members-error="membersError"
      @retry-details="retryWorkspaceDetails"
      @retry-members="retryWorkspaceMembers"
    />

  </div>

</template>

<style scoped>

.workspaces-view {
  display: flex;
  flex-direction: column;

  gap: 18px;

  width: 100%;
  min-width: 0;

  padding-bottom: 16px;
}


/* ========================================
   Workspace Grid
======================================== */

.workspaces-grid {
  display: grid;

  grid-template-columns: repeat(3, minmax(0, 1fr));

  gap: 16px;
}


/* ========================================
   Empty State
======================================== */

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  min-height: 310px;

  padding: 30px;

  border: 1px solid rgb(255 255 255 / 85%);
  border-radius: 18px;

  background: rgb(255 255 255 / 45%);

  text-align: center;
}

.empty-icon {
  display: grid;
  place-items: center;

  width: 65px;
  height: 65px;

  margin-bottom: 18px;

  border: 1px solid rgb(255 255 255 / 80%);
  border-radius: 18px;

  background: linear-gradient(
    145deg,
    #ffffff,
    #ddd6fe
  );

  color: #7c3aed;

  box-shadow:
    0 5px 18px rgb(109 40 217 / 12%);
}

.empty-icon svg {
  width: 32px;
  height: 32px;
}

.empty-state h2 {
  margin: 0;

  color: var(--color-content);

  font-size: 18px;
  font-weight: 700;
}

.empty-state p {
  margin: 8px 0 0;

  color: var(--color-muted);

  font-size: 13px;
}

.empty-button {
  min-height: 38px;

  margin-top: 20px;

  padding: 0 18px;

  border: 1px solid rgb(165 180 252 / 50%);
  border-radius: 10px;

  background: rgb(99 102 241 / 10%);

  color: var(--color-primary);

  font-size: 12px;
  font-weight: 600;

  transition: background 200ms ease;
}

.empty-button:hover {
  background: rgb(99 102 241 / 18%);
}

.empty-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}


/* Dark Mode */

:global([data-theme='dark']) .empty-state {
  border-color: rgb(148 163 184 / 15%);

  background: rgb(30 41 59 / 40%);
}

:global([data-theme='dark']) .empty-icon {
  border-color: rgb(167 139 250 / 20%);

  background: linear-gradient(
    145deg,
    #39316c,
    #27234e
  );

  color: #c4b5fd;
}


/* Responsive */

@media (min-width: 1024px) and (max-width: 1250px) {

  .workspaces-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

}

@media (max-width: 850px) {

  .workspaces-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

}

@media (max-width: 580px) {

  .workspaces-view {
    gap: 14px;
  }

  .workspaces-grid {
    grid-template-columns: minmax(0, 1fr);

    gap: 12px;
  }

}

@media (prefers-reduced-motion: reduce) {

  .empty-button {
    transition: none;
  }

}

</style>