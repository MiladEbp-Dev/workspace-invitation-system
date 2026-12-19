<script setup lang="ts">
import { computed } from 'vue'
import BaseModal from '@/components/BaseModal.vue'

interface Invitation {
  id: number
  invited_user: {
    id: number
    name: string
    email: string
  }
  status: 'pending' | 'accepted' | 'revoked' | 'expired'
  expires_at: string
}

const props = withDefaults(defineProps<{
  workspaceName: string
  invitation: Invitation | null
  isRevoking?: boolean
  serverError?: string | null
}>(), {
  isRevoking: false,
  serverError: null,
})

const isOpen = defineModel<boolean>({ required: true })

const emit = defineEmits<{
  revoke: [id: number]
  clearError: []
}>()

// Modal Visibility

const modalVisibility = computed({
  get: () => isOpen.value,

  set: (value: boolean) => {

    if (props.isRevoking && !value) return

    if (!value) {
      emit('clearError')
    }

    isOpen.value = value

  },
})

// Revoke Availability

const canRevoke = computed(() => {

  const invitation = props.invitation

  return (
    !!invitation &&
    invitation.status === 'pending' &&
    Date.parse(invitation.expires_at) > Date.now() &&
    !props.isRevoking
  )

})

// Handle Revoke

function handleRevoke(): void {

  const invitation = props.invitation

  if (
    !invitation ||
    !canRevoke.value ||
    Date.parse(invitation.expires_at) <= Date.now()
  ) return

  emit('clearError')

  emit('revoke', invitation.id)

}

// Handle Cancel

function handleCancel(): void {

  if (props.isRevoking) return

  modalVisibility.value = false

}
</script>

<template>
  <BaseModal
    v-model="modalVisibility"
    title="Revoke Invitation"
    size="md"
  >
    <div
      v-if="invitation"
      class="revoke-content"
      :aria-busy="isRevoking"
    >
      <header class="revoke-header">
        <div class="icon-wrapper">
          <div class="modal-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M20 11V8a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h7M3 7l8 6 8-6M16 15l6 6m0-6-6 6" />
            </svg>
          </div>
        </div>

        <h2>Revoke Invitation?</h2>

        <p>
          Are you sure you want to revoke this invitation?
        </p>
      </header>

      <section
        class="invitation-info"
        aria-label="Invitation details"
      >
        <div class="person">
          <span class="avatar">
            {{ invitation.invited_user.name.charAt(0).toUpperCase() }}
          </span>

          <div class="person-info">
            <strong>{{ invitation.invited_user.name }}</strong>
            <span>{{ invitation.invited_user.email }}</span>
          </div>

          <span class="status">
            {{ invitation.status }}
          </span>
        </div>

        <div class="workspace-row">
          <span>Workspace</span>
          <strong>{{ workspaceName }}</strong>
        </div>
      </section>

      <div class="warning-box">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M10.3 4.5 2.8 18a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.5a2 2 0 0 0-3.4 0Z"/>
          <path d="M12 9v4m0 4h.01"/>
        </svg>

        <div>
          <h3>This action cannot be undone.</h3>

          <p>
            The invited user will no longer be able to
            accept this invitation.
          </p>
        </div>
      </div>

      <!-- Backend Error -->

      <div
        v-if="serverError"
        class="error-box"
        role="alert"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5m0 3h.01" />
        </svg>

        <span>{{ serverError }}</span>
      </div>

    </div>

    <template #footer>

      <button
        type="button"
        class="cancel-button"
        data-autofocus
        :disabled="isRevoking"
        @click="handleCancel"
      >
        Cancel
      </button>

      <button
        type="button"
        class="revoke-button"
        :disabled="!canRevoke"
        @click="handleRevoke"
      >
        <span
          v-if="isRevoking"
          class="spinner"
          aria-hidden="true"
        />

        <svg
          v-else
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="m6 6 12 12M18 6 6 18"/>
        </svg>

        {{ isRevoking ? 'Revoking...' : 'Revoke Invitation' }}

      </button>

    </template>
  </BaseModal>
</template>

<style scoped>

.revoke-content {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.revoke-header {
  text-align: center;
}

.icon-wrapper {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  margin: 0 auto 12px;
  border: 1px solid #fff;
  border-radius: 18px;
  background: linear-gradient(145deg, #fff, #fee2e2);
  box-shadow: 0 5px 18px #dc262615;
}

.modal-icon {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 13px;
  background: linear-gradient(145deg, #fff1f2, #fecaca);
  color: #dc2626;
  box-shadow: inset 0 1px 3px #ffffffcc, 0 4px 12px #dc262620;
}

.modal-icon svg {
  width: 26px;
  height: 26px;
}

h2 {
  font-size: 24px;
  font-weight: 750;
  letter-spacing: -.6px;
  color: var(--color-content);
}

.revoke-header p {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--color-muted);
}

.invitation-info {
  padding: 14px;
  border: 1px solid #8b5cf61a;
  border-radius: 13px;
  background: #8b5cf608;
}

.person {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 11px;
  background: linear-gradient(145deg, #fff, #ddd6fe);
  color: #6d28d9;
  font-weight: 750;
}

.person-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex: 1;
  min-width: 0;
}

.person-info strong,
.workspace-row strong {
  font-size: 13px;
  color: var(--color-content);
  overflow-wrap: anywhere;
}

.person-info span,
.workspace-row span {
  font-size: 12px;
  color: var(--color-muted);
  overflow-wrap: anywhere;
}

.status {
  flex-shrink: 0;
  padding: 5px 9px;
  border-radius: 20px;
  background: #fef3c7;
  color: #92400e;
  font-size: 11px;
  font-weight: 650;
  text-transform: capitalize;
}

.workspace-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #94a3b826;
}

.warning-box {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px;
  border: 1px solid #fecaca;
  border-radius: 12px;
  background: #fff1f2;
  color: #be123c;
}

.warning-box svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.warning-box h3 {
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 4px;
}

.warning-box p {
  font-size: 12px;
  line-height: 1.6;
}

/* Backend Error */

.error-box {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px;
  border: 1px solid #fca5a5;
  border-radius: 10px;
  background: #fef2f2;
  color: #b91c1c;
  font-size: 12px;
  line-height: 1.6;
}

.error-box svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.error-box span {
  overflow-wrap: anywhere;
}

/* Buttons */

.cancel-button,
.revoke-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 650;
  transition: background 200ms ease, box-shadow 200ms ease;
}

.cancel-button {
  border: 1px solid var(--color-border);
  background: #ffffffb3;
  color: var(--color-content);
}

.cancel-button:hover:not(:disabled) {
  background: #fff;
}

.revoke-button {
  border: 1px solid #ef444466;
  background: linear-gradient(135deg, #ef4444, #dc2626, #b91c1c);
  color: #fff;
  box-shadow: 0 4px 12px #dc262625;
}

.revoke-button svg {
  width: 16px;
  height: 16px;
}

.revoke-button:hover:not(:disabled) {
  box-shadow: 0 5px 16px #dc262640;
}

.cancel-button:disabled,
.revoke-button:disabled {
  opacity: .5;
  cursor: not-allowed;
}

.cancel-button:focus-visible,
.revoke-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

/* Loading Spinner */

.spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border: 2px solid #ffffff55;
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 700ms linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Dark Mode */

:global([data-theme='dark']) .icon-wrapper {
  background: #7f1d1d33;
  border-color: #f8717133;
}

:global([data-theme='dark']) .modal-icon {
  background: #7f1d1d;
  color: #fecaca;
  box-shadow: none;
}

:global([data-theme='dark']) .avatar {
  background: #373063;
  color: #c4b5fd;
}

:global([data-theme='dark']) .warning-box {
  background: #7f1d1d26;
  border-color: #f8717133;
  color: #fca5a5;
}

:global([data-theme='dark']) .error-box {
  background: #7f1d1d33;
  border-color: #f8717155;
  color: #fca5a5;
}

:global([data-theme='dark']) .cancel-button {
  background: #1e293b;
}

:global([data-theme='dark']) .cancel-button:hover:not(:disabled) {
  background: #334155;
}

/* Responsive */

@media (max-width: 640px) {

  .revoke-content {
    gap: 14px;
  }

  h2 {
    font-size: 22px;
  }

  .cancel-button,
  .revoke-button {
    padding: 0 12px;
  }

}

@media (prefers-reduced-motion: reduce) {

  .cancel-button,
  .revoke-button {
    transition: none;
  }

  .spinner {
    animation: none;
  }

}

</style>