<script setup lang="ts">

const props = withDefaults(
  defineProps<{
    workspaceName: string
    loading?: boolean
    serverError?: string | null
  }>(),
  {
    loading: false,
    serverError: null,
  }
)

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'confirm'): void
  (e: 'clearError'): void
}>()

function handleClose(): void {

  if (props.loading) return

  emit('clearError')

  emit('close')

}

function handleConfirm(): void {

  if (props.loading) return

  emit('clearError')

  emit('confirm')

}

</script>

<template>
  <Teleport to="body">
    <div
      class="modal-overlay"
      @click.self="handleClose"
    >
      <div
        class="accept-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="accept-modal-title"
        :aria-busy="loading"
      >
        <button
          type="button"
          class="close-button"
          aria-label="Close"
          :disabled="loading"
          @click="handleClose"
        >
          &times;
        </button>

        <div class="modal-icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="m8 12 3 3 5-6" />
          </svg>
        </div>

        <h2 id="accept-modal-title">
          Accept Invitation
        </h2>

        <p class="modal-description">
          Are you sure you want to join this workspace?
        </p>

        <div class="workspace-preview">
          <div class="workspace-avatar">
            {{ workspaceName.charAt(0).toUpperCase() }}
          </div>

          <div class="workspace-information">
            <span>Workspace</span>
            <strong>{{ workspaceName }}</strong>
          </div>
        </div>

        <p class="confirmation-note">
          By accepting this invitation, you will become
          a member of this workspace.
        </p>

        <!-- Server Error -->

        <div
          v-if="serverError"
          class="server-error"
          role="alert"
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
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>

          <span>{{ serverError }}</span>
        </div>

        <div class="modal-actions">
          <button
            type="button"
            class="cancel-button"
            :disabled="loading"
            @click="handleClose"
          >
            Cancel
          </button>

          <button
            type="button"
            class="accept-button"
            :disabled="loading"
            @click="handleConfirm"
          >
            <span
              v-if="loading"
              class="spinner"
              aria-hidden="true"
            ></span>

            {{ loading ? 'Accepting...' : 'Accept Invitation' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 20px;

  background: rgb(15 23 42 / 45%);
  backdrop-filter: blur(7px);
}

.accept-modal {
  position: relative;

  width: 100%;
  max-width: 440px;
  max-height: 90vh;

  padding: 30px;
  overflow-y: auto;
  box-sizing: border-box;

  border: 1px solid rgb(139 92 246 / 15%);
  border-radius: 24px;

  background: #fff;
  color: var(--color-content, #172033);

  box-shadow: 0 25px 80px rgb(15 23 42 / 20%);

  text-align: center;
}

.close-button {
  position: absolute;
  top: 14px;
  right: 16px;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 32px;
  height: 32px;

  padding: 0;
  border: none;
  border-radius: 9px;

  background: rgb(139 92 246 / 8%);
  color: var(--color-muted, #64748b);

  font-size: 24px;
  line-height: 1;
  cursor: pointer;
}

.modal-icon {
  display: grid;
  place-items: center;

  width: 70px;
  height: 70px;

  margin: 0 auto 20px;

  border: 1px solid rgb(139 92 246 / 20%);
  border-radius: 22px;

  background: linear-gradient(
    135deg,
    rgb(139 92 246 / 15%),
    rgb(99 102 241 / 8%)
  );

  color: #7c3aed;
}

.modal-icon svg {
  width: 36px;
  height: 36px;
}

.accept-modal h2 {
  margin: 0;

  font-size: 23px;
  font-weight: 750;
  letter-spacing: -0.5px;
}

.modal-description {
  margin: 10px 0 24px;

  color: var(--color-muted, #64748b);
  font-size: 13px;
  line-height: 1.7;
}

.workspace-preview {
  display: flex;
  align-items: center;

  gap: 14px;
  padding: 16px;

  border: 1px solid rgb(139 92 246 / 15%);
  border-radius: 14px;

  background: rgb(139 92 246 / 5%);

  text-align: left;
}

.workspace-avatar {
  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 46px;
  height: 46px;

  border-radius: 13px;

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #4f46e5
  );

  color: #fff;
  font-size: 20px;
  font-weight: 700;

  box-shadow: 0 4px 12px rgb(79 70 229 / 20%);
}

.workspace-information {
  display: flex;
  flex-direction: column;

  min-width: 0;
  gap: 5px;
}

.workspace-information span {
  color: var(--color-muted, #64748b);
  font-size: 11px;
}

.workspace-information strong {
  font-size: 14px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.confirmation-note {
  margin: 18px 0 24px;

  color: var(--color-muted, #64748b);
  font-size: 12px;
  line-height: 1.8;
}

/* Server Error */

.server-error {
  display: flex;
  align-items: flex-start;

  gap: 10px;

  margin: 0 0 20px;
  padding: 12px 14px;

  border: 1px solid rgb(239 68 68 / 20%);
  border-radius: 11px;

  background: rgb(239 68 68 / 7%);
  color: #dc2626;

  font-size: 12px;
  font-weight: 500;
  line-height: 1.7;

  text-align: left;
  overflow-wrap: anywhere;
}

.server-error svg {
  width: 18px;
  height: 18px;

  flex-shrink: 0;

  margin-top: 1px;
}

.server-error span {
  min-width: 0;
}

.modal-actions {
  display: flex;
  gap: 12px;
}

.modal-actions button {
  display: flex;
  align-items: center;
  justify-content: center;

  flex: 1;
  gap: 8px;

  min-height: 44px;
  padding: 10px 14px;

  border-radius: 11px;

  font-size: 13px;
  font-weight: 600;

  cursor: pointer;

  transition: background 200ms ease,
              transform 200ms ease;
}

.cancel-button {
  border: 1px solid rgb(139 92 246 / 18%);

  background: rgb(139 92 246 / 5%);
  color: var(--color-content, #172033);
}

.cancel-button:hover:not(:disabled) {
  background: rgb(139 92 246 / 12%);
}

.accept-button {
  border: none;

  background: linear-gradient(
    110deg,
    #7c3aed,
    #4f46e5
  );

  color: #fff;

  box-shadow: 0 5px 15px rgb(79 70 229 / 20%);
}

.accept-button:hover:not(:disabled) {
  transform: translateY(-2px);
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  width: 15px;
  height: 15px;

  border: 2px solid rgb(255 255 255 / 35%);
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

:global([data-theme='dark']) .accept-modal {
  background: #1e293b;
  color: #f1f5f9;
  border-color: rgb(139 92 246 / 25%);
}

:global([data-theme='dark']) .modal-icon {
  color: #c4b5fd;
}

:global([data-theme='dark']) .cancel-button {
  color: #e2e8f0;
}

:global([data-theme='dark']) .workspace-preview {
  background: rgb(139 92 246 / 10%);
}

:global([data-theme='dark']) .server-error {
  background: rgb(239 68 68 / 10%);
  border-color: rgb(248 113 113 / 25%);
  color: #fca5a5;
}

/* Responsive */

@media (max-width: 480px) {
  .accept-modal {
    padding: 24px 18px;
  }

  .modal-actions {
    flex-direction: column-reverse;
  }
}

@media (prefers-reduced-motion: reduce) {
  .modal-actions button {
    transition: none;
  }

  .accept-button:hover:not(:disabled) {
    transform: none;
  }

  .spinner {
    animation: none;
  }
}
</style>