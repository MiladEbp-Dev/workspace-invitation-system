<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useInvitationStore } from '@/stores/invitation.store'
import { useAuthStore } from '@/stores/auth.store'
import { useWorkspaceStore } from '@/stores/workspace.store'
import type { ReceivedInvitation } from '@/services/invitation.service'

import ReceivedInvitationsPageHeader from '@/components/ReceivedInvitationsPageHeader.vue'
import ReceivedInvitationCard from '@/components/ReceivedInvitationCard.vue'
import AcceptInvitationModal from '@/components/AcceptInvitationModal.vue'

const router = useRouter()
const invitationStore = useInvitationStore()
const authStore = useAuthStore()
const workspaceStore = useWorkspaceStore()
const {
  receivedInvitations,
  isLoadingReceived,
  receivedError,
  isAccepting,
  acceptError,
} = storeToRefs(invitationStore)

const activeInvitations = computed(() =>
  receivedInvitations.value.filter(
    invitation => invitation.status === 'pending' &&
      Date.parse(invitation.expires_at) > Date.now(),
  ).map(invitation => ({ ...invitation, status: 'pending' as const })),
)

const pendingCount = computed(() => activeInvitations.value.length)
const selectedInvitation = ref<ReceivedInvitation | null>(null)
const acceptanceNotice = ref('')
let successTimer: ReturnType<typeof setTimeout> | undefined
let isViewActive = true

function clearSuccessMessage(): void {
  if (successTimer !== undefined) clearTimeout(successTimer)
  successTimer = undefined
  acceptanceNotice.value = ''
}

function showSuccessMessage(message: string): void {
  clearSuccessMessage()
  acceptanceNotice.value = message
  successTimer = setTimeout(clearSuccessMessage, 3000)
}

onMounted(() => {
  void invitationStore.fetchReceivedInvitations()
})

onBeforeUnmount(() => {
  isViewActive = false
  clearSuccessMessage()
  selectedInvitation.value = null
  invitationStore.clearReceivedInvitations()
})

function retryReceivedInvitations(): void {
  if (isAccepting.value) return
  void invitationStore.fetchReceivedInvitations()
}

function handleAccept(invitation: { id: number }): void {
  if (isAccepting.value) return
  invitationStore.clearAcceptError()
  clearSuccessMessage()
  selectedInvitation.value = activeInvitations.value.find(item =>
    item.id === invitation.id && Date.parse(item.expires_at) > Date.now()
  ) ?? null
}

function closeAcceptModal(): void {
  if (isAccepting.value) return
  invitationStore.clearAcceptError()
  selectedInvitation.value = null
}

async function confirmAccept(): Promise<void> {
  const invitation = selectedInvitation.value
  const authToken = authStore.token
  if (!invitation || !authToken || isAccepting.value) return

  const result = await invitationStore.acceptInvitation({
    token: invitation.token,
  })

  if (!isViewActive || authStore.token !== authToken ||
      selectedInvitation.value?.id !== invitation.id) return

  if (!result) return

  closeAcceptModal()
  showSuccessMessage('Invitation accepted successfully.')
  await Promise.all([
    invitationStore.fetchReceivedInvitations(),
    workspaceStore.fetchWorkspaces(),
  ])
}

function goToWorkspaces(): void {
  void router.push('/workspaces')
}
</script>

<template>
  <section class="received-invitations-view">

    <!-- Page Header -->

    <ReceivedInvitationsPageHeader />

    <!-- Overview Banner -->

    <div class="invitations-overview">

      <div class="overview-icon">

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M22 12h-6l-2 3h-4l-2-3H2" />

          <path
            d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z"
          />
        </svg>

      </div>

      <div class="overview-content">

        <h2>Your received invitations</h2>

        <p>
          Accept an invitation to become a workspace member.
        </p>

      </div>

      <div class="pending-counter">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
          aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        <span>{{ isLoadingReceived || receivedError ? "—" : pendingCount }} Pending</span>
      </div>

    </div>

    <!-- Scrollable Content -->

    <div class="invitations-content">

      <div v-if="acceptanceNotice" class="acceptance-notice" role="status">
        {{ acceptanceNotice }}
      </div>

      <div v-if="isLoadingReceived" class="empty-state" role="status">
        <div class="received-spinner" aria-hidden="true"></div>
        <h2>Loading invitations...</h2>
      </div>

      <div v-else-if="receivedError" class="empty-state" role="alert">
        <h2>Unable to load invitations</h2>
        <p>{{ receivedError }}</p>
        <button type="button" class="explore-button" @click="retryReceivedInvitations">
          Try Again
        </button>
      </div>

      <!-- Invitations Grid -->

      <div
        v-else-if="activeInvitations.length > 0"
        class="invitations-grid"
      >

        <ReceivedInvitationCard
          v-for="invitation in activeInvitations"
          :key="invitation.id"
          :invitation="invitation"
          @accept="handleAccept"
        />

      </div>

      <!-- Empty State -->

      <div
        v-else
        class="empty-state"
      >

        <div class="empty-state-icon">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M22 12h-6l-2 3h-4l-2-3H2" />

            <path
              d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z"
            />
          </svg>

        </div>

        <h2>No pending invitations</h2>

        <p>
          You're all caught up!
          New workspace invitations will appear here.
        </p>

        <button
          type="button"
          class="explore-button"
          @click="goToWorkspaces"
        >
          Explore My Workspaces

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>

        </button>

      </div>

    </div>
    <!-- Accept Invitation Modal -->

    <AcceptInvitationModal
    v-if="selectedInvitation"
    :workspace-name="selectedInvitation.workspace.name"
    :loading="isAccepting"
    :server-error="acceptError"
    @close="closeAcceptModal"
    @confirm="confirmAccept"
    @clear-error="invitationStore.clearAcceptError"
    />
  </section>
</template>

<style scoped>
/* ========================================
   Page Container
======================================== */

.received-invitations-view {
  display: flex;
  flex-direction: column;

  width: 100%;
  height: 100%;
  min-height: 0;
  min-width: 0;

  gap: 20px;

  overflow: hidden;
}

.received-invitations-view > header {
  flex-shrink: 0;
}

/* ========================================
   Overview Banner
======================================== */

.invitations-overview {
  position: relative;

  display: flex;
  align-items: center;

  flex-shrink: 0;

  gap: 16px;
  padding: 18px 22px;

  overflow: hidden;

  border: 1px solid rgb(165 180 252 / 30%);
  border-radius: 18px;

  background:
    radial-gradient(
      ellipse at 100% 0%,
      rgb(167 139 250 / 12%),
      transparent 55%
    ),
    linear-gradient(
      120deg,
      rgb(255 255 255 / 90%),
      rgb(238 242 255 / 75%)
    );

  backdrop-filter: blur(16px);

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 80%),
    0 4px 18px rgb(79 70 229 / 5%);
}

/* ========================================
   Overview Icon
======================================== */

.overview-icon {
  display: grid;
  place-items: center;

  width: 48px;
  height: 48px;

  flex-shrink: 0;

  border: 1px solid rgb(139 92 246 / 18%);
  border-radius: 14px;

  background: linear-gradient(
    145deg,
    rgb(139 92 246 / 14%),
    rgb(99 102 241 / 8%)
  );

  color: var(--color-primary);

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 60%),
    0 4px 10px rgb(79 70 229 / 5%);
}

.overview-icon svg {
  width: 25px;
  height: 25px;
}

/* ========================================
   Overview Content
======================================== */

.overview-content {
  flex: 1;
  min-width: 0;
}

.overview-content h2 {
  margin: 0;

  color: var(--color-content);

  font-size: 15px;
  font-weight: 700;
}

.overview-content p {
  margin: 5px 0 0;

  color: var(--color-muted);

  font-size: 12px;
  line-height: 1.6;
}

/* ========================================
   Scrollable Content
======================================== */

.invitations-content {
  flex: 1;

  min-height: 0;
  min-width: 0;

  padding: 5px 5px 18px;

  overflow-x: hidden;
  overflow-y: auto;

  scrollbar-width: thin;

  scrollbar-color:
    rgb(139 92 246 / 30%)
    transparent;
}

/* ========================================
   Invitations Grid
======================================== */

.invitations-grid {
  display: grid;

  grid-template-columns:
    repeat(auto-fill, minmax(min(100%, 320px), 380px));

  align-items: stretch;
  justify-content: start;

  gap: 18px;
}

/* ========================================
   Empty State
======================================== */

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  min-height: 360px;
  height: 100%;

  gap: 14px;
  padding: 30px;

  text-align: center;
}

.empty-state-icon {
  display: grid;
  place-items: center;

  width: 88px;
  height: 88px;

  margin-bottom: 8px;

  border: 1px solid rgb(139 92 246 / 18%);
  border-radius: 26px;

  background: linear-gradient(
    145deg,
    rgb(139 92 246 / 14%),
    rgb(99 102 241 / 5%)
  );

  color: var(--color-primary);

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 50%),
    0 10px 30px rgb(79 70 229 / 8%);
}

.empty-state-icon svg {
  width: 43px;
  height: 43px;
}

.empty-state h2 {
  margin: 0;

  color: var(--color-content);

  font-size: 21px;
  font-weight: 700;

  letter-spacing: -0.5px;
}

.empty-state p {
  max-width: 340px;

  margin: 0;

  color: var(--color-muted);

  font-size: 13px;
  line-height: 1.8;
}

/* ========================================
   Explore Button
======================================== */

.explore-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 10px;

  min-height: 44px;

  margin-top: 8px;
  padding: 10px 18px;

  border: 1px solid rgb(139 92 246 / 20%);
  border-radius: 11px;

  background: rgb(139 92 246 / 9%);

  color: var(--color-primary);

  font-size: 13px;
  font-weight: 600;

  transition:
    background 200ms ease,
    transform 200ms ease;
}

.explore-button svg {
  width: 17px;
  height: 17px;
}

.explore-button:hover {
  background: rgb(139 92 246 / 15%);
  transform: translateY(-2px);
}

.explore-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .invitations-overview {
  border-color: rgb(129 140 248 / 18%);

  background:
    radial-gradient(
      ellipse at 100% 0%,
      rgb(139 92 246 / 12%),
      transparent 55%
    ),
    linear-gradient(
      120deg,
      rgb(30 41 59 / 85%),
      rgb(17 24 39 / 85%)
    );

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 4%),
    0 4px 18px rgb(0 0 0 / 15%);
}

:global([data-theme='dark']) .overview-icon,
:global([data-theme='dark']) .empty-state-icon {
  color: #c4b5fd;

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 5%);
}

:global([data-theme='dark']) .explore-button {
  color: #c4b5fd;
}

/* ========================================
   Responsive
======================================== */

@media (max-width: 640px) {
  .received-invitations-view {
    gap: 14px;
  }

  .invitations-overview {
    padding: 14px;
    gap: 12px;
  }

  .overview-icon {
    width: 42px;
    height: 42px;
  }

  .overview-content h2 {
    font-size: 13px;
  }

  .overview-content p {
    font-size: 11px;
  }

  .invitations-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }

  .empty-state {
    min-height: 300px;
    padding: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .explore-button {
    transition: none;
  }

  .explore-button:hover {
    transform: none;
  }
}
/* Pending Counter */
.pending-counter {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  gap: 8px;
  margin-left: auto;
  padding: 10px 16px;
  border: 1px solid rgb(139 92 246 / 20%);
  border-radius: 12px;
  background: linear-gradient(135deg, rgb(139 92 246 / 12%), rgb(99 102 241 / 7%));
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}
.pending-counter svg {
  width: 18px;
  height: 18px;
}
:global([data-theme='dark']) .pending-counter {
  color: #c4b5fd;
  border-color: rgb(167 139 250 / 25%);
  background: rgb(139 92 246 / 15%);
}
@media (max-width: 640px) {
  .invitations-overview { flex-wrap: wrap; }
  .overview-content { flex-basis: calc(100% - 54px); }
  .pending-counter { gap: 5px; padding: 7px 10px; font-size: 11px; }
  .pending-counter svg { width: 15px; height: 15px; }
}

.received-spinner {
  width: 36px;
  height: 36px;
  border: 3px solid rgb(139 92 246 / 20%);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: received-spin 800ms linear infinite;
}
@keyframes received-spin { to { transform: rotate(360deg); } }
.acceptance-notice {
  padding: 12px 16px;
  margin-bottom: 12px;
  border: 1px solid rgb(34 197 94 / 25%);
  border-radius: 12px;
  background: rgb(34 197 94 / 8%);
  color: #15803d;
  font-size: 13px;
}
:global([data-theme='dark']) .acceptance-notice {
  color: #86efac;
}

@media (prefers-reduced-motion: reduce) {
  .received-spinner { animation: none; }
}
</style>