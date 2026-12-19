<script setup lang="ts">
import { computed } from 'vue'

interface InvitationUser {
  id: number
  name: string
  email: string
}

interface ReceivedInvitation {
  id: number
  workspace_id: number
  workspace: {
    id: number
    name: string
    owner_id: number
    owner: InvitationUser
  }
  invited_by: InvitationUser
  status: 'pending'
  created_at: string
  expires_at: string
  token: string | null
}

const props = defineProps<{
  invitation: ReceivedInvitation
}>()

const emit = defineEmits<{
  accept: [invitation: ReceivedInvitation]
}>()

const workspaceInitial = computed(() =>
  props.invitation.workspace.name.charAt(0).toUpperCase(),
)

const inviterInitial = computed(() =>
  props.invitation.invited_by.name.charAt(0).toUpperCase(),
)

function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

function formatTime(value: string): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(value))
}

function handleAccept(): void {
  if (!props.invitation.token) return

  if (Date.parse(props.invitation.expires_at) <= Date.now()) {
    return
  }

  emit('accept', props.invitation)
}
</script>

<template>
  <article class="received-invitation-card">

    <!-- Workspace Information -->

    <div class="card-header">

      <div class="workspace-icon">
        {{ workspaceInitial }}
      </div>

      <div class="workspace-information">
        <h3 :title="invitation.workspace.name">
          {{ invitation.workspace.name }}
        </h3>

        <p>Workspace invitation</p>
      </div>

      <span class="pending-badge">
        <span class="pending-dot"></span>
        Pending
      </span>

    </div>

    <div class="card-divider"></div>

    <!-- Inviter Information -->

    <div class="inviter-section">

      <span class="section-label">
        Invited by
      </span>

      <div class="inviter-information">

        <div class="inviter-avatar">
          {{ inviterInitial }}
        </div>

        <div class="inviter-details">
          <h4>{{ invitation.invited_by.name }}</h4>

          <p :title="invitation.invited_by.email">
            {{ invitation.invited_by.email }}
          </p>
        </div>

      </div>

    </div>

    <!-- Invitation Dates -->

    <div class="invitation-dates">

      <div class="date-box">

        <div class="date-label">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 10h18" />
          </svg>

          <span>Invited on</span>
        </div>

        <strong>
          {{ formatDate(invitation.created_at) }}
        </strong>

        <span class="date-time">
          {{ formatTime(invitation.created_at) }}
        </span>

      </div>

      <div class="date-box expiry-box">

        <div class="date-label">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>

          <span>Expires at</span>
        </div>

        <strong>
          {{ formatDate(invitation.expires_at) }}
        </strong>

        <span class="date-time">
          {{ formatTime(invitation.expires_at) }}
        </span>

      </div>

    </div>

    <!-- Accept Button -->

    <button
      type="button"
      class="accept-button"
      :disabled="!invitation.token"
      @click="handleAccept"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </svg>

      <span>Accept Invitation</span>
    </button>

    <p v-if="!invitation.token" class="unavailable-message">
      This invitation cannot be accepted.
    </p>

  </article>
</template>

<style scoped>
/* ========================================
   Card Container
======================================== */

.received-invitation-card {
  position: relative;

  display: flex;
  flex-direction: column;

  width: 100%;
  min-width: 0;

  gap: 20px;
  padding: 22px;

  border: 1px solid rgb(165 180 252 / 30%);
  border-radius: 20px;

  background: linear-gradient(
    145deg,
    rgb(255 255 255 / 96%),
    rgb(248 250 255 / 80%)
  );

  backdrop-filter: blur(18px);

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 90%),
    0 8px 24px rgb(79 70 229 / 7%),
    0 2px 6px rgb(15 23 42 / 3%);

  transition:
    transform 250ms ease,
    box-shadow 250ms ease,
    border-color 250ms ease;
}

.received-invitation-card:hover {
  transform: translateY(-3px);

  border-color: rgb(139 92 246 / 40%);

  box-shadow:
    0 12px 30px rgb(79 70 229 / 12%),
    0 4px 10px rgb(15 23 42 / 4%);
}

/* ========================================
   Card Header
======================================== */

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.workspace-icon {
  display: grid;
  place-items: center;

  width: 52px;
  height: 52px;

  flex-shrink: 0;

  border: 1px solid rgb(196 181 253 / 65%);
  border-radius: 14px;

  background: linear-gradient(
    145deg,
    #a78bfa,
    #6366f1 55%,
    #4338ca
  );

  color: #ffffff;

  font-size: 24px;
  font-weight: 750;

  box-shadow:
    inset 0 1px 3px rgb(255 255 255 / 35%),
    0 5px 12px rgb(79 70 229 / 22%);
}

.workspace-information {
  flex: 1;
  min-width: 0;
}

.workspace-information h3 {
  margin: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: var(--color-content);

  font-size: 15px;
  font-weight: 700;
}

.workspace-information p {
  margin: 5px 0 0;

  color: var(--color-muted);

  font-size: 11px;
}

/* ========================================
   Pending Badge
======================================== */

.pending-badge {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;

  gap: 5px;
  padding: 6px 9px;

  border: 1px solid rgb(245 158 11 / 20%);
  border-radius: 20px;

  background: rgb(245 158 11 / 10%);

  color: #b45309;

  font-size: 10px;
  font-weight: 600;
}

.pending-dot {
  width: 6px;
  height: 6px;

  border-radius: 50%;

  background: #f59e0b;
}

/* ========================================
   Divider
======================================== */

.card-divider {
  height: 1px;

  background: linear-gradient(
    90deg,
    transparent,
    rgb(148 163 184 / 25%),
    transparent
  );
}

/* ========================================
   Inviter Information
======================================== */

.inviter-section {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.section-label {
  color: var(--color-muted);

  font-size: 10px;
  font-weight: 650;

  letter-spacing: 0.8px;
  text-transform: uppercase;
}

.inviter-information {
  display: flex;
  align-items: center;
  gap: 11px;
}

.inviter-avatar {
  display: grid;
  place-items: center;

  width: 42px;
  height: 42px;

  flex-shrink: 0;

  border: 1px solid rgb(139 92 246 / 15%);
  border-radius: 50%;

  background: linear-gradient(
    145deg,
    #ede9fe,
    #ddd6fe
  );

  color: #6d28d9;

  font-size: 16px;
  font-weight: 700;
}

.inviter-details {
  min-width: 0;
}

.inviter-details h4 {
  margin: 0;

  color: var(--color-content);

  font-size: 13px;
  font-weight: 650;
}

.inviter-details p {
  margin: 4px 0 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: var(--color-muted);

  font-size: 12px;
}

/* ========================================
   Invitation Dates
======================================== */

.invitation-dates {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.date-box {
  display: flex;
  flex-direction: column;

  gap: 7px;
  padding: 13px 11px;

  border: 1px solid rgb(148 163 184 / 13%);
  border-radius: 12px;

  background: rgb(226 232 240 / 25%);
}

.date-label {
  display: flex;
  align-items: center;

  gap: 6px;

  color: var(--color-muted);

  font-size: 11px;
  font-weight: 500;
}

.date-label svg {
  width: 15px;
  height: 15px;

  flex-shrink: 0;
}

.date-box strong {
  color: var(--color-content);

  font-size: 12px;
  font-weight: 650;
}

.date-time {
  color: var(--color-muted);

  font-size: 11px;
}

.expiry-box {
  border-color: rgb(245 158 11 / 17%);

  background: rgb(245 158 11 / 6%);
}

.expiry-box .date-label,
.expiry-box .date-time {
  color: #b45309;
}

/* ========================================
   Accept Button
======================================== */

.accept-button {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  min-height: 46px;

  gap: 9px;
  margin-top: auto;

  border: 1px solid rgb(167 139 250 / 50%);
  border-radius: 11px;

  background: linear-gradient(
    110deg,
    #7c3aed,
    #6366f1 55%,
    #4f46e5
  );

  color: #ffffff;

  font-size: 13px;
  font-weight: 600;

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 20%),
    0 5px 14px rgb(79 70 229 / 20%);

  transition:
    transform 200ms ease,
    box-shadow 200ms ease,
    filter 200ms ease;
}

.accept-button svg {
  width: 19px;
  height: 19px;
}

.accept-button:not(:disabled):hover {
  transform: translateY(-1px);

  filter: brightness(1.07);

  box-shadow:
    0 7px 20px rgb(79 70 229 / 30%);
}

.accept-button:not(:disabled):active {
  transform: translateY(0);
}

.accept-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

.accept-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.unavailable-message {
  margin: -10px 0 0;

  color: var(--color-error);

  font-size: 11px;
  text-align: center;
}

/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .received-invitation-card {
  border-color: rgb(129 140 248 / 18%);

  background: linear-gradient(
    145deg,
    rgb(30 41 59 / 95%),
    rgb(17 24 39 / 90%)
  );

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 4%),
    0 8px 24px rgb(0 0 0 / 20%);
}

:global([data-theme='dark']) .pending-badge {
  color: #fbbf24;
}

:global([data-theme='dark']) .inviter-avatar {
  background: rgb(139 92 246 / 20%);
  color: #c4b5fd;
}

:global([data-theme='dark']) .date-box {
  background: rgb(148 163 184 / 6%);
}

:global([data-theme='dark']) .expiry-box {
  background: rgb(245 158 11 / 8%);
}

:global([data-theme='dark']) .expiry-box .date-label,
:global([data-theme='dark']) .expiry-box .date-time {
  color: #fbbf24;
}

/* ========================================
   Responsive
======================================== */

@media (max-width: 480px) {
  .received-invitation-card {
    padding: 16px;
    gap: 17px;
  }

  .workspace-icon {
    width: 44px;
    height: 44px;

    font-size: 20px;
  }

  .workspace-information h3 {
    font-size: 13px;
  }

  .card-header {
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .received-invitation-card,
  .accept-button {
    transition: none;
  }

  .received-invitation-card:hover,
  .accept-button:not(:disabled):hover {
    transform: none;
  }
}
</style>