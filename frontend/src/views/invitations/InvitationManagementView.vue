<script setup lang="ts">

import { storeToRefs } from 'pinia'
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { useWorkspaceStore } from '@/stores/workspace.store'
import { useInvitationStore } from '@/stores/invitation.store'


import InvitationPageHeader from '@/components/InvitationPageHeader.vue'
import InvitationWorkspaceSelector from '@/components/InvitationWorkspaceSelector.vue'
import InvitationToolbar from '@/components/InvitationToolbar.vue'
import InvitationTable from '@/components/InvitationTable.vue'
import CreateInvitationModal from '@/components/CreateInvitationModal.vue'
import RevokeInvitationModal from '@/components/RevokeInvitationModal.vue'


/* ========================================
   Types
======================================== */

type StoredStatus =
  | 'pending'
  | 'accepted'
  | 'revoked'

type Status = StoredStatus | 'expired'

type Filter = 'all' | Status




/* ========================================
   Router
======================================== */

const router = useRouter()


/* ========================================
   Owned Workspaces
======================================== */

const authStore = useAuthStore()
const workspaceStore = useWorkspaceStore()

const ownedWorkspaces = computed(() => {
  return workspaceStore.workspaces.filter(
    workspace => workspace.owner_id === authStore.user?.id
  )
})

onMounted(async () => {
  await workspaceStore.fetchWorkspaces()
})


/* ========================================
   State
======================================== */

const selectedWorkspaceId = ref<number | null>(null)

const search = ref('')

const filter = ref<Filter>('all')

const successMessage = ref('')
let successTimer: ReturnType<typeof setTimeout> | undefined

function clearSuccessMessage(): void {
  if (successTimer !== undefined) clearTimeout(successTimer)
  successTimer = undefined
  successMessage.value = ''
}

function showSuccessMessage(message: string): void {
  clearSuccessMessage()
  successMessage.value = message
  successTimer = setTimeout(clearSuccessMessage, 3000)
}
let isViewActive = true

const isCreateInvitationOpen = ref(false)

const isRevokeInvitationOpen = ref(false)

const selectedInvitationId = ref<number | null>(null)


/* ========================================
   Invitation Store
======================================== */

const invitationStore = useInvitationStore()
const {
  invitations,
  isLoading: isLoadingInvitations,
  error: invitationsError,
  isCreating,
  createError,
  isRevoking,
  revokeError,
} = storeToRefs(invitationStore)

function retryInvitations(): void {
  const id = selectedWorkspaceId.value
  if (id === null || !ownedWorkspaces.value.some(item => item.id === id)) return
  void invitationStore.fetchInvitations(id)
}

onBeforeUnmount(() => {
  isViewActive = false
  clearSuccessMessage()
  invitationStore.clearInvitations()
})


/* ========================================
   Watchers
======================================== */

watch(
  ownedWorkspaces,

  (items) => {

    if (items.length === 1) {

      selectedWorkspaceId.value = items[0]!.id

    } else if (
      !items.some(
        item => item.id === selectedWorkspaceId.value
      )
    ) {

      selectedWorkspaceId.value = null

    }

  },

  {
    immediate: true,
    deep: true,
  }
)

watch(selectedWorkspaceId, async (workspaceId) => {

  isCreateInvitationOpen.value = false
  isRevokeInvitationOpen.value = false
  selectedInvitationId.value = null

  search.value = ''

  filter.value = 'all'

  clearSuccessMessage()

  invitationStore.clearInvitations()
  if (workspaceId === null || !ownedWorkspaces.value.some(item => item.id === workspaceId)) return
  await invitationStore.fetchInvitations(workspaceId)

}, { immediate: true })


/* ========================================
   Selected Workspace
======================================== */

const selectedWorkspace = computed(() => {

  return ownedWorkspaces.value.find(
    item => item.id === selectedWorkspaceId.value
  )

})


/* ========================================
   Workspace Invitations
======================================== */

const workspaceInvitations = computed(() => {

  return invitations.value

    .filter(
      item => item.workspace_id === selectedWorkspaceId.value
    )

    .map(item => ({

      ...item,

      status: (
        item.status === 'pending' &&
        Date.parse(item.expires_at) <= Date.now()
          ? 'expired'
          : item.status
      ) as Status,

    }))

})


const selectedInvitation = computed(() => {
  return workspaceInvitations.value.find(
    item => item.id === selectedInvitationId.value,
  ) ?? null
})


/* ========================================
   Invitation Counts
======================================== */

const counts = computed<Record<Filter, number>>(() => {

  const result: Record<Filter, number> = {

    all: workspaceInvitations.value.length,

    pending: 0,

    accepted: 0,

    revoked: 0,

    expired: 0,

  }

  for (const item of workspaceInvitations.value) {

    result[item.status]++

  }

  return result

})


/* ========================================
   Filtered Invitations
======================================== */

const filteredInvitations = computed(() => {

  const query = search.value.trim().toLowerCase()

  return workspaceInvitations.value.filter(item => {

    const matchesFilter =
      filter.value === 'all' ||
      item.status === filter.value

    const matchesSearch =
      !query ||
      item.invited_user.name.toLowerCase().includes(query) ||
      item.invited_user.email.toLowerCase().includes(query)

    return matchesFilter && matchesSearch

  })

})


/* ========================================
   Actions
======================================== */

function handleCreateInvitation(): void {
  if (!selectedWorkspace.value || isCreating.value || isRevoking.value) return

  invitationStore.clearCreateError()
  clearSuccessMessage()
  isCreateInvitationOpen.value = true
}

async function handleInvitationCreated(email: string): Promise<void> {
  const workspaceId = selectedWorkspaceId.value
  const authToken = authStore.token

  if (workspaceId === null || !selectedWorkspace.value ||
      !authToken || isCreating.value || isRevoking.value) return

  const result = await invitationStore.createInvitation(workspaceId, { email })

  if (!isViewActive || authStore.token !== authToken ||
      selectedWorkspaceId.value !== workspaceId) {
    invitationStore.clearCreateError()
    return
  }

  if (!result) return

  isCreateInvitationOpen.value = false
  showSuccessMessage('Invitation created successfully.')

  await invitationStore.fetchInvitations(workspaceId)
}

function handleRevokeInvitation(id: number): void {
  if (isRevoking.value || isCreating.value) return
  const invitation = workspaceInvitations.value.find(item => item.id === id)

  if (!invitation || invitation.status !== 'pending' ||
      !(Date.parse(invitation.expires_at) > Date.now())) return

  invitationStore.clearRevokeError()
  clearSuccessMessage()
  selectedInvitationId.value = id
  isRevokeInvitationOpen.value = true
}

async function handleInvitationRevoked(id: number): Promise<void> {
  const workspaceId = selectedWorkspaceId.value
  const authToken = authStore.token
  const invitation = selectedInvitation.value

  if (workspaceId === null || !selectedWorkspace.value || !authToken ||
      isRevoking.value || isCreating.value || !invitation ||
      invitation.id !== id || invitation.status !== 'pending' ||
      !(Date.parse(invitation.expires_at) > Date.now())) return

  const result = await invitationStore.revokeInvitation(workspaceId, id)

  if (!isViewActive || authStore.token !== authToken ||
      selectedWorkspaceId.value !== workspaceId ||
      selectedInvitationId.value !== id) return

  if (!result) return

  isRevokeInvitationOpen.value = false
  selectedInvitationId.value = null
  showSuccessMessage(result.message)

  await invitationStore.fetchInvitations(workspaceId)
}

</script>


<template>

  <div class="invitation-view">
    <Teleport to="body">
      <p v-if="successMessage" class="success-toast" role="status">
        {{ successMessage }}
      </p>
    </Teleport>

    <!-- Page Header -->

    <InvitationPageHeader />


    <!-- Workspace Loading and Error -->
    <section v-if="workspaceStore.isLoading" class="empty-state" role="status">
      <h2>Loading workspaces...</h2>
      <p>Please wait a moment.</p>
    </section>

    <section v-else-if="workspaceStore.error" class="empty-state" role="alert">
      <h2>Unable to load workspaces</h2>
      <p>{{ workspaceStore.error }}</p>
      <button type="button" @click="workspaceStore.fetchWorkspaces()">Try Again</button>
    </section>

    <!-- No Owned Workspaces -->

    <section
      v-else-if="!ownedWorkspaces.length"
      class="empty-state"
    >

      <div class="empty-icon">
        ＋
      </div>

      <h2>No owned workspaces yet</h2>

      <p>
        You need to own a workspace before you can
        create and manage invitations.
      </p>

      <button
        type="button"
        @click="router.push({ name: 'workspaces' })"
      >
        Go to Workspaces
      </button>

    </section>


    <template v-else>

      <!-- Workspace Selector -->

      <InvitationWorkspaceSelector
        v-model="selectedWorkspaceId"
        :inert="isCreating || isRevoking"
        :workspaces="ownedWorkspaces"
        @create="handleCreateInvitation"
      />


      <!-- No Workspace Selected -->

      <section
        v-if="!selectedWorkspace"
        class="empty-state"
      >

        <div class="empty-icon">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <rect
              x="3"
              y="5"
              width="18"
              height="14"
              rx="3"
            />

            <path d="m3 7 9 6 9-6" />

          </svg>

        </div>

        <h2>Select a workspace to get started</h2>

        <p>
          Choose a workspace above to view and manage
          its invitations.
        </p>

      </section>


      <!-- Invitation Loading and Error -->
      <section v-else-if="isLoadingInvitations" class="empty-state" role="status">
        <h2>Loading invitations...</h2>
        <p>Please wait a moment.</p>
      </section>

      <section v-else-if="invitationsError" class="empty-state" role="alert">
        <h2>Unable to load invitations</h2>
        <p>{{ invitationsError }}</p>
        <button type="button" @click="retryInvitations">Try Again</button>
      </section>

      <!-- No Invitations -->

      <section
        v-else-if="!workspaceInvitations.length"
        class="empty-state"
      >

        <div class="empty-icon">
          ＋
        </div>

        <h2>No invitations yet</h2>

        <p>
          Create your first invitation to collaborate with others.
        </p>

        <button
          type="button"
          @click="handleCreateInvitation"
        >
          + Create First Invitation
        </button>

      </section>


      <!-- Invitations -->

      <template v-else>

        <!-- Fixed Toolbar -->

        <InvitationToolbar
          v-model:search="search"
          v-model:filter="filter"
          :counts="counts"
        />


        <!-- Flexible Table Container -->

        <div class="invitation-table-container">

          <InvitationTable
            :workspace-name="selectedWorkspace.name"
            :invitations="filteredInvitations"
            :total="counts.all"
            @revoke="handleRevokeInvitation"
          />

        </div>

      </template>

    </template>

    <CreateInvitationModal
      v-if="selectedWorkspace"
      v-model="isCreateInvitationOpen"
      :workspace-name="selectedWorkspace.name"
      :is-creating="isCreating"
      :server-error="createError"
      @create="handleInvitationCreated"
      @clear-error="invitationStore.clearCreateError()"
    />

    <RevokeInvitationModal
      v-if="selectedWorkspace"
      v-model="isRevokeInvitationOpen"
      :workspace-name="selectedWorkspace.name"
      :invitation="selectedInvitation"
      :is-revoking="isRevoking"
      :server-error="revokeError"
      @revoke="handleInvitationRevoked"
      @clear-error="invitationStore.clearRevokeError()"
    />

  </div>

</template>


<style scoped>

/* ========================================
   Invitation View
======================================== */

.invitation-view {
  display: flex;
  flex-direction: column;

  gap: 18px;

  width: 100%;
  height: 100%;

  min-width: 0;
  min-height: 0;

  overflow: hidden;
}

.invitation-view > * {
  flex-shrink: 0;
}


/* ========================================
   Invitation Table Container
======================================== */

.invitation-view > .invitation-table-container {
  display: flex;
  flex-direction: column;

  flex: 1 1 0;

  width: 100%;

  min-width: 0;
  min-height: 0;

  overflow: hidden;
}


/* ========================================
   Empty State
======================================== */

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 12px;

  min-height: 290px;

  padding: 36px 20px;

  border: 1px solid #ffffffdf;
  border-radius: 18px;

  background: #ffffff9c;

  text-align: center;

  box-shadow:
    0 5px 20px #4f46e50c;
}

.empty-icon {
  display: grid;
  place-items: center;

  width: 68px;
  height: 68px;

  border: 1px solid white;
  border-radius: 19px;

  background: linear-gradient(
    145deg,
    #ffffff,
    #ddd0ff
  );

  color: #7c3aed;

  font-size: 32px;

  box-shadow:
    0 5px 18px #7c3aed20;
}

.empty-icon svg {
  width: 34px;
  height: 34px;
}

h2 {
  font-size: 19px;
  font-weight: 700;

  color: var(--color-content);
}

p {
  font-size: 13px;

  color: var(--color-muted);
}


/* ========================================
   Empty State Button
======================================== */

button {
  padding: 12px 20px;

  border-radius: 12px;

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #4f46e5
  );

  color: white;

  font-size: 12px;
  font-weight: 650;
}

button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}


/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .empty-state {
  background: #1e293bb3;

  border-color: #475569;
}

:global([data-theme='dark']) .empty-icon {
  background: #373063;

  border-color: #6555a0;

  color: #c4b5fd;
}


/* ========================================
   Responsive
======================================== */

@media (max-width: 1023px),
       (max-height: 650px) {

  .invitation-view {
    height: auto;

    overflow: visible;
  }

  .invitation-view > .invitation-table-container {
    flex: none;

    overflow: visible;
  }

}

@media (max-width: 640px) {

  .invitation-view {
    gap: 12px;
  }

  .empty-state {
    min-height: 230px;
  }

}

 .success-toast {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 9999;
  max-width: calc(100vw - 48px);
  padding: 14px 20px;
  border: 1px solid #86efac;
  border-radius: 12px;
  background: #f0fdf4;
  color: #166534;
  box-shadow: 0 6px 24px #0002;
  font-size: 13px;
}
:global([data-theme='dark']) .success-toast {
  background: #14532d;
  color: #dcfce7;
  border-color: #166534;
}

</style>