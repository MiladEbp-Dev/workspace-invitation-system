<script setup lang="ts">

import { computed, ref, watch } from 'vue'

import BaseModal from '@/components/BaseModal.vue'




const props = defineProps<{
  workspaceName: string
  isCreating?: boolean
  serverError?: string | null
}>()

const isOpen = defineModel<boolean>({
  required: true,
})

const emit = defineEmits<{
  create: [email: string]
  clearError: []
}>()



const email = ref<string>('')

const errorMessage = ref<string>('')

const displayedError = computed(() => errorMessage.value || props.serverError || '')

const modalOpen = computed({
  get: () => isOpen.value,
  set: (value: boolean) => {
    if (!props.isCreating) isOpen.value = value
  },
})




function resetForm(): void {

  email.value = ''

  errorMessage.value = ''

}

watch(isOpen, (value) => {

  if (value) {
    resetForm()
    emit('clearError')
  }

})

watch(email, () => {

  errorMessage.value = ''
  emit('clearError')

})




function validateForm(): boolean {

  const value = email.value.trim()

  if (!value) {

    errorMessage.value = 'Email address is required.'

    return false

  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(value)) {

    errorMessage.value = 'Please enter a valid email address.'

    return false

  }

  return true

}


/* ========================================
   Actions
======================================== */

function handleClose(): void {

  if (props.isCreating) return

  isOpen.value = false

}

function handleSubmit(): void {

  if (props.isCreating) return

  emit('clearError')

  if (!validateForm()) {
    return
  }

  emit('create', email.value.trim())

}

</script>


<template>

    <BaseModal
    v-model="modalOpen"
    title="Create Invitation"
    size="md"
    >

    <form
      class="invitation-form"
      novalidate
      @submit.prevent="handleSubmit"
    >

      <!-- Modal Header -->

      <header class="modal-header">

        <div class="modal-icon-wrapper">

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

        </div>

        <h2 class="modal-title">
          Create Invitation
        </h2>

        <p class="modal-description">
          Invite a new member to collaborate in your workspace.
        </p>

      </header>


      <!-- Form Content -->

      <div class="form-content">

        <!-- Selected Workspace -->

        <div class="form-group">

          <span class="form-label">
            Selected Workspace
          </span>

          <div class="selected-workspace">

            <div class="workspace-icon">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >

                <path d="m12 3 10 5-10 5L2 8l10-5Z" />

                <path d="m2 12 10 5 10-5" />

                <path d="m2 16 10 5 10-5" />

              </svg>

            </div>

            <div class="workspace-information">

              <strong>
                {{ workspaceName }}
              </strong>

              <span>
                Your workspace
              </span>

            </div>

            <svg
              class="lock-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              aria-hidden="true"
            >

              <rect
                x="5"
                y="10"
                width="14"
                height="11"
                rx="2"
              />

              <path d="M8 10V7a4 4 0 0 1 8 0v3" />

            </svg>

          </div>

        </div>


        <!-- Email Address -->

        <div class="form-group">

          <label
            for="invitation-email"
            class="form-label"
          >

            Email Address

            <span class="required-mark">*</span>

          </label>

          <div
            class="email-input-container"
            :class="{ 'input-error': displayedError }"
          >

            <svg
              class="email-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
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

            <input
              id="invitation-email"
              v-model="email"
              type="email"
              placeholder="e.g. name@example.com"
              autocomplete="email"
              required
              :disabled="isCreating"
              :aria-invalid="!!displayedError"
              :aria-describedby="
                displayedError
                  ? 'invitation-email-error'
                  : 'invitation-email-hint'
              "
            />

          </div>

          <p
            v-if="displayedError"
            id="invitation-email-error"
            class="error-message"
            role="alert"
          >

            {{ displayedError }}

          </p>

          <p
            v-else
            id="invitation-email-hint"
            class="input-hint"
          >

            Enter the email address of a registered user.

          </p>

        </div>


        <!-- Information Box -->

        <div class="information-box">

          <div class="information-icon">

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

          </div>

          <div class="information-content">

            <h3>
              Invitation expires in 24 hours
            </h3>

            <p>
              The invited user must accept the invitation
              before it expires. You can revoke a pending
              invitation at any time before expiration.
            </p>

          </div>

        </div>

      </div>


      <!-- Modal Footer -->

      <footer class="modal-footer">

        <button
          type="button"
          class="cancel-button"
          :disabled="isCreating"
          @click="handleClose"
        >

          Cancel

        </button>

        <button
          type="submit"
          class="create-button"
          :disabled="isCreating"
          :aria-busy="!!isCreating"
        >

          <span v-if="isCreating" class="loading-spinner" aria-hidden="true"></span>
          <svg
            v-else
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >

            <path d="m22 2-7 20-4-9-9-4 20-7Z" />

            <path d="M22 2 11 13" />

          </svg>

          {{ isCreating ? 'Creating...' : 'Create Invitation' }}

        </button>

      </footer>

    </form>

  </BaseModal>

</template>


<style scoped>

/* ========================================
   Form
======================================== */

.invitation-form {
  display: flex;
  flex-direction: column;

  width: 100%;

  min-width: 0;
}


/* ========================================
   Modal Header
======================================== */

.modal-header {
  padding: 0 0 16px;
}

.modal-icon-wrapper {
  display: grid;
  place-items: center;

  width: 60px;
  height: 60px;

  margin-bottom: 12px;

  border: 1px solid rgb(255 255 255 / 90%);
  border-radius: 20px;

  background: linear-gradient(
    145deg,
    rgb(255 255 255 / 95%),
    rgb(221 214 254 / 45%)
  );

  box-shadow:
    0 5px 20px rgb(124 58 237 / 10%);
}

.modal-icon {
  display: grid;
  place-items: center;

  width: 46px;
  height: 46px;

  border: 1px solid rgb(255 255 255 / 85%);
  border-radius: 15px;

  background: linear-gradient(
    145deg,
    #ffffff,
    #ddd6fe,
    #c4b5fd
  );

  color: #7c3aed;

  box-shadow:
    inset 0 1px 3px rgb(255 255 255 / 90%),
    0 5px 14px rgb(124 58 237 / 20%);
}

.modal-icon svg {
  width: 24px;
  height: 24px;
}

.modal-title {
  color: var(--color-content);

  font-size: 26px;
  font-weight: 750;

  letter-spacing: -.8px;
}

.modal-description {
  margin-top: 6px;

  color: var(--color-muted);

  font-size: 13px;
  line-height: 1.6;
}


/* ========================================
   Form Content
======================================== */

.form-content {
  display: flex;
  flex-direction: column;

  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;

  gap: 7px;

  min-width: 0;
}

.form-label {
  color: var(--color-content);

  font-size: 13px;
  font-weight: 650;
}

.required-mark {
  color: var(--color-error);
}


/* ========================================
   Selected Workspace
======================================== */

.selected-workspace {
  display: flex;
  align-items: center;

  gap: 12px;

  min-height: 56px;

  padding: 8px 12px;

  border: 1px solid rgb(139 92 246 / 12%);
  border-radius: 12px;

  background: rgb(139 92 246 / 5%);
}

.workspace-icon {
  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 36px;
  height: 36px;

  border: 1px solid rgb(255 255 255 / 90%);
  border-radius: 11px;

  background: linear-gradient(
    145deg,
    #ffffff,
    #ddd6fe
  );

  color: #7c3aed;

  box-shadow:
    0 3px 10px rgb(124 58 237 / 10%);
}

.workspace-icon svg {
  width: 23px;
  height: 23px;
}

.workspace-information {
  display: flex;
  flex-direction: column;

  flex: 1;

  gap: 4px;

  min-width: 0;
}

.workspace-information strong {
  overflow: hidden;

  color: var(--color-content);

  font-size: 13px;
  font-weight: 700;

  text-overflow: ellipsis;
  white-space: nowrap;
}

.workspace-information span {
  color: var(--color-muted);

  font-size: 11px;
}

.lock-icon {
  flex-shrink: 0;

  width: 17px;
  height: 17px;

  color: var(--color-muted);

  opacity: .7;
}


/* ========================================
   Email Input
======================================== */

.email-input-container {
  display: flex;
  align-items: center;

  gap: 11px;

  height: 44px;

  padding: 0 14px;

  border: 1px solid var(--color-border);
  border-radius: 10px;

  background: rgb(255 255 255 / 85%);

  transition:
    border-color 200ms ease,
    box-shadow 200ms ease;
}

.email-input-container:focus-within {
  border-color: #a5b4fc;

  box-shadow:
    0 0 0 3px rgb(99 102 241 / 10%);
}

.email-icon {
  flex-shrink: 0;

  width: 19px;
  height: 19px;

  color: var(--color-muted);
}

.email-input-container input {
  width: 100%;

  min-width: 0;

  border: none;
  outline: none;

  background: transparent;

  color: var(--color-content);

  font-size: 13px;
}

.email-input-container input::placeholder {
  color: var(--color-muted);

  opacity: .65;
}

.input-hint {
  color: var(--color-muted);

  font-size: 11px;
  line-height: 1.6;
}


/* ========================================
   Validation Error
======================================== */

.email-input-container.input-error {
  border-color: var(--color-error);

  box-shadow:
    0 0 0 3px rgb(220 38 38 / 6%);
}

.error-message {
  color: var(--color-error);

  font-size: 12px;
  line-height: 1.6;
}


/* ========================================
   Information Box
======================================== */

.information-box {
  display: flex;
  align-items: flex-start;

  gap: 10px;

  padding: 12px;

  border: 1px solid rgb(139 92 246 / 10%);
  border-radius: 12px;

  background: linear-gradient(
    135deg,
    rgb(139 92 246 / 7%),
    rgb(99 102 241 / 4%)
  );
}

.information-icon {
  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 34px;
  height: 34px;

  border-radius: 9px;

  background: rgb(139 92 246 / 12%);

  color: #7c3aed;
}

.information-icon svg {
  width: 20px;
  height: 20px;
}

.information-content {
  min-width: 0;
}

.information-content h3 {
  margin-bottom: 4px;

  color: #7c3aed;

  font-size: 12px;
  font-weight: 700;
}

.information-content p {
  color: var(--color-muted);

  font-size: 12px;
  line-height: 1.6;
}


/* ========================================
   Modal Footer
======================================== */

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;

  gap: 12px;

  margin-top: 18px;

  padding-top: 12px;

  border-top: 1px solid rgb(148 163 184 / 12%);
}

.cancel-button,
.create-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 9px;

  min-height: 42px;

  padding: 0 18px;

  border-radius: 10px;

  font-size: 12px;
  font-weight: 650;

  transition:
    background 200ms ease,
    box-shadow 200ms ease,
    transform 200ms ease;
}

.cancel-button {
  border: 1px solid var(--color-border);

  background: rgb(255 255 255 / 75%);

  color: var(--color-muted);
}

.cancel-button:hover:not(:disabled) {
  background: #ffffff;

  color: var(--color-content);
}

.create-button {
  border: 1px solid rgb(196 181 253 / 40%);

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #6366f1,
    #4f46e5
  );

  color: #ffffff;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 20%),
    0 5px 16px rgb(79 70 229 / 22%);
}

.create-button svg {
  width: 17px;
  height: 17px;
}

.create-button:hover:not(:disabled) {
  transform: translateY(-1px);

  box-shadow:
    0 7px 20px rgb(79 70 229 / 30%);
}

.create-button:active:not(:disabled) {
  transform: translateY(0);
}

.cancel-button:focus-visible,
.create-button:focus-visible {
  outline: 2px solid var(--color-primary);

  outline-offset: 3px;
}


/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .modal-icon-wrapper {
  border-color: rgb(148 163 184 / 15%);

  background: rgb(139 92 246 / 10%);
}

:global([data-theme='dark']) .modal-icon,
:global([data-theme='dark']) .workspace-icon {
  border-color: rgb(167 139 250 / 20%);

  background: linear-gradient(
    145deg,
    #43366b,
    #302453
  );

  color: #c4b5fd;

  box-shadow: none;
}

:global([data-theme='dark']) .selected-workspace {
  background: rgb(139 92 246 / 8%);
}

:global([data-theme='dark']) .email-input-container {
  background: rgb(15 23 42 / 65%);
}

:global([data-theme='dark']) .information-box {
  background: rgb(139 92 246 / 8%);
}

:global([data-theme='dark']) .information-icon,
:global([data-theme='dark']) .information-content h3 {
  color: #c4b5fd;
}

:global([data-theme='dark']) .cancel-button {
  background: rgb(30 41 59 / 80%);
}

:global([data-theme='dark']) .cancel-button:hover:not(:disabled) {
  background: #334155;
}


/* ========================================
   Responsive
======================================== */

@media (max-width: 640px) {

  .modal-header {
    padding-bottom: 14px;
  }

  .modal-title {
    font-size: 23px;
  }

  .form-content {
    gap: 14px;
  }

  .modal-footer {
    margin-top: 16px;
  }

  .cancel-button,
  .create-button {
    padding: 0 13px;
  }

}


/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .email-input-container,
  .cancel-button,
  .create-button {
    transition: none;
  }

  .create-button:hover:not(:disabled) {
    transform: none;
  }

}

.cancel-button:disabled,
.create-button:disabled {
  opacity: .6;
  cursor: not-allowed;
  transform: none;
}

.email-input-container input:disabled {
  cursor: not-allowed;
  opacity: .7;
}

.loading-spinner {
  width: 17px;
  height: 17px;
  border: 2px solid rgb(255 255 255 / 40%);
  border-top-color: white;
  border-radius: 50%;
  animation: invitation-spin .7s linear infinite;
}

@keyframes invitation-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .loading-spinner { animation: none; }
}

</style>