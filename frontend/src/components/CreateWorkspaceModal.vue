<script setup lang="ts">

import { ref, watch, useId, computed } from 'vue'

import BaseModal from '@/components/BaseModal.vue'

const props = defineProps<{
  isCreating?: boolean
  serverError?: string | null
}>()

const isOpen = defineModel<boolean>({
  required: true,
})

const emit = defineEmits<{
  create: [name: string]
  clearError: []
}>()

const formId = useId()
const inputId = useId()
const errorId = useId()

const name = ref<string>('')

const errorMessage = ref<string>('')

const displayedError = computed(() => {
  return errorMessage.value || props.serverError || ''
})

watch(isOpen, (value) => {

  if (value) {

    name.value = ''

    errorMessage.value = ''

    emit('clearError')

  }

}, { immediate: true })

function closeModal(): void {

  if (props.isCreating) return

  isOpen.value = false

}

function handleModalUpdate(value: boolean): void {
  if (!value && props.isCreating) return
  isOpen.value = value
}

function clearErrors(): void {

  errorMessage.value = ''

  emit('clearError')

}

function handleSubmit(): void {

  if (props.isCreating) return

  clearErrors()

  const workspaceName = name.value.trim()

  if (!workspaceName) {

    errorMessage.value = 'Workspace name is required.'

    return

  }

  emit('create', workspaceName)

}

</script>

<template>

  <BaseModal
    :model-value="isOpen"
    @update:model-value="handleModalUpdate"
    title="Create Workspace"
    size="md"
  >

    <div class="create-workspace">

      <!-- Header -->

      <div class="create-header">

        <div class="heading-icon-wrapper">

          <div class="heading-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >

              <path d="m12 2 10 5-10 5L2 7l10-5Z" />

              <path d="m2 12 10 5 10-5" />

              <path d="m2 17 10 5 10-5" />

            </svg>

          </div>

        </div>

        <h2>Create Workspace</h2>

        <p>
          Create a new space to organize your work
          and collaborate with your team.
        </p>

      </div>


      <!-- Form -->

      <form
        :id="formId"
        class="create-form"
        novalidate
        @submit.prevent="handleSubmit"
      >

        <div class="form-group">

          <label :for="inputId">

            Workspace Name

            <span class="required-mark">*</span>

          </label>

          <input
            :id="inputId"
            v-model="name"
            type="text"
            name="name"
            placeholder="e.g. Development Team"
            autocomplete="off"
            data-autofocus
            required
            class="workspace-input"
            :disabled="isCreating"
            :class="{ 'input-error': displayedError }"
            :aria-invalid="!!displayedError"
            :aria-describedby="
              displayedError ? errorId : undefined
            "
            @input="clearErrors"
          />

          <Transition name="error">

            <div
              v-if="displayedError"
              :id="errorId"
              class="error-message"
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

                <path d="M12 8v5M12 16h.01" />

              </svg>

              {{ displayedError }}

            </div>

          </Transition>

        </div>

      </form>


      <!-- Owner Information -->

      <div class="information-box">

        <div class="information-icon">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >

            <path d="m2 7 5 4 5-7 5 7 5-4-2 12H4L2 7Z" />

          </svg>

        </div>

        <div class="information-content">

          <strong>You're the owner</strong>

          <p>
            You will automatically become the owner
            of this workspace and can invite other members.
          </p>

        </div>

      </div>

    </div>


    <!-- Footer -->

    <template #footer>

      <button
        type="button"
        class="cancel-button"
        :disabled="isCreating"
        @click="closeModal"
      >
        Cancel
      </button>

      <button
        type="submit"
        :form="formId"
        class="submit-button"
        :disabled="isCreating"
        :aria-busy="isCreating"
      >

        <span v-if="isCreating" class="loading-spinner" aria-hidden="true"></span>

        <svg v-else
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>

        {{ isCreating ? 'Creating...' : 'Create Workspace' }}

      </button>

    </template>

  </BaseModal>

</template>

<style scoped>

.create-workspace {
  display: flex;
  flex-direction: column;

  gap: 24px;
}


/* Header */

.create-header {
  padding-right: 20px;
}

.heading-icon-wrapper {
  display: grid;
  place-items: center;

  width: 72px;
  height: 72px;

  margin-bottom: 20px;

  border: 1px solid rgb(255 255 255 / 95%);
  border-radius: 21px;

  background: linear-gradient(
    145deg,
    #ffffff,
    #ede9fe
  );

  box-shadow:
    0 6px 20px rgb(109 40 217 / 12%);
}

.heading-icon {
  display: grid;
  place-items: center;

  width: 56px;
  height: 56px;

  border: 1px solid rgb(255 255 255 / 70%);
  border-radius: 16px;

  background: linear-gradient(
    145deg,
    #f5f3ff,
    #ddd6fe,
    #a78bfa
  );

  color: #6d28d9;

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 80%),
    0 4px 12px rgb(109 40 217 / 20%);
}

.heading-icon svg {
  width: 31px;
  height: 31px;

  filter: drop-shadow(
    0 3px 4px rgb(109 40 217 / 20%)
  );
}

.create-header h2 {
  margin: 0;

  color: var(--color-content);

  font-size: 25px;
  font-weight: 750;

  letter-spacing: -.04em;
}

.create-header p {
  margin: 8px 0 0;

  color: var(--color-muted);

  font-size: 13px;
  line-height: 1.8;
}


/* Form */

.create-form {
  width: 100%;
}

.form-group {
  display: flex;
  flex-direction: column;

  gap: 9px;
}

.form-group label {
  color: var(--color-content);

  font-size: 13px;
  font-weight: 650;
}

.required-mark {
  color: var(--color-error);
}

.workspace-input {
  width: 100%;
  height: 48px;

  padding: 0 15px;

  border: 1px solid #dcdff0;
  border-radius: 12px;

  background: rgb(255 255 255 / 80%);

  color: var(--color-content);

  font-size: 13px;

  outline: none;

  transition:
    border-color 200ms ease,
    box-shadow 200ms ease;
}

.workspace-input::placeholder {
  color: var(--color-muted);

  opacity: .65;
}

.workspace-input:focus {
  border-color: #a78bfa;

  box-shadow:
    0 0 0 4px rgb(139 92 246 / 10%);
}

.workspace-input.input-error {
  border-color: var(--color-error);
}

.error-message {
  display: flex;
  align-items: center;

  gap: 7px;

  color: var(--color-error);

  font-size: 12px;
}

.error-message svg {
  width: 16px;
  height: 16px;

  flex-shrink: 0;
}


/* Information Box */

.information-box {
  display: flex;
  align-items: flex-start;

  gap: 12px;

  padding: 15px;

  border: 1px solid rgb(167 139 250 / 18%);
  border-radius: 13px;

  background: linear-gradient(
    135deg,
    rgb(237 233 254 / 80%),
    rgb(224 231 255 / 40%)
  );
}

.information-icon {
  display: grid;
  place-items: center;

  width: 34px;
  height: 34px;

  flex-shrink: 0;

  border-radius: 10px;

  background: rgb(139 92 246 / 12%);

  color: #7c3aed;
}

.information-icon svg {
  width: 20px;
  height: 20px;
}

.information-content strong {
  color: #6d28d9;

  font-size: 12px;
  font-weight: 650;
}

.information-content p {
  margin: 5px 0 0;

  color: var(--color-muted);

  font-size: 12px;
  line-height: 1.7;
}


/* Buttons */

.cancel-button,
.submit-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 8px;

  min-height: 42px;

  padding: 0 18px;

  border-radius: 11px;

  font-size: 12px;
  font-weight: 650;

  transition:
    transform 200ms ease,
    box-shadow 200ms ease,
    background 200ms ease;
}

.cancel-button {
  border: 1px solid rgb(148 163 184 / 22%);

  background: rgb(255 255 255 / 65%);

  color: var(--color-muted);
}

.cancel-button:hover {
  background: #ffffff;

  color: var(--color-content);
}

.submit-button {
  border: 1px solid rgb(196 181 253 / 50%);

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #6366f1,
    #4338ca
  );

  color: #ffffff;

  box-shadow:
    inset 0 1px 3px rgb(255 255 255 / 20%),
    0 5px 14px rgb(79 70 229 / 22%);
}

.submit-button svg {
  width: 18px;
  height: 18px;
}

.submit-button:hover {
  transform: translateY(-2px);

  box-shadow:
    0 8px 20px rgb(79 70 229 / 30%);
}

.submit-button:active {
  transform: translateY(0);
}

.cancel-button:focus-visible,
.submit-button:focus-visible {
  outline: 2px solid var(--color-primary);

  outline-offset: 3px;
}


/* Error Animation */

.error-enter-active,
.error-leave-active {
  transition:
    opacity 200ms ease,
    transform 200ms ease;
}

.error-enter-from,
.error-leave-to {
  opacity: 0;

  transform: translateY(-4px);
}


/* Dark Mode */

:global([data-theme='dark']) .heading-icon-wrapper {
  border-color: rgb(167 139 250 / 18%);

  background: linear-gradient(
    145deg,
    #39316c,
    #27234e
  );
}

:global([data-theme='dark']) .heading-icon {
  border-color: rgb(167 139 250 / 20%);

  background: linear-gradient(
    145deg,
    #6353a8,
    #433878
  );

  color: #e9d5ff;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 15%);
}

:global([data-theme='dark']) .workspace-input {
  border-color: rgb(148 163 184 / 20%);

  background: rgb(15 23 42 / 45%);
}

:global([data-theme='dark']) .workspace-input:focus {
  border-color: #a78bfa;
}

:global([data-theme='dark']) .workspace-input.input-error {
  border-color: var(--color-error);
}

:global([data-theme='dark']) .information-box {
  background: rgb(139 92 246 / 8%);
}

:global([data-theme='dark']) .information-icon,
:global([data-theme='dark']) .information-content strong {
  color: #c4b5fd;
}

:global([data-theme='dark']) .cancel-button {
  background: rgb(255 255 255 / 5%);
}

:global([data-theme='dark']) .cancel-button:hover {
  background: rgb(255 255 255 / 10%);
}


/* Reduced Motion */

@media (prefers-reduced-motion: reduce) {

  .cancel-button,
  .submit-button,
  .workspace-input,
  .error-enter-active,
  .error-leave-active {
    transition: none;
  }

  .submit-button:hover {
    transform: none;
  }

}


/* Create request state */
.cancel-button:disabled,
.submit-button:disabled,
.workspace-input:disabled {
  opacity: .65;
  cursor: not-allowed;
}

.submit-button:disabled:hover {
  transform: none;
}

.loading-spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgb(255 255 255 / 35%);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: workspace-spin .7s linear infinite;
}

@keyframes workspace-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .loading-spinner { animation: none; }
}

</style>