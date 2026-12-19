<script setup lang="ts">
import { reactive, ref, onBeforeUnmount } from 'vue'
import axios from 'axios'

import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'

import { useAuthStore } from '@/stores/auth.store'

import type { RegisterForm } from '@/services/auth.service'
import type { ApiErrorResponse } from '@/services/api'

// Store

const authStore = useAuthStore()

// Form

const form = reactive<RegisterForm>({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
})

// Message State

const errorMessage = ref<string>('')

const successMessage = ref<string>('')

// Timers

let errorTimer: ReturnType<typeof setTimeout> | undefined

let successTimer: ReturnType<typeof setTimeout> | undefined

let isUnmounted = false

// Show Error

function showError(message: string): void {

  if (isUnmounted) return

  clearTimeout(errorTimer)
  clearTimeout(successTimer)

  successMessage.value = ''

  errorMessage.value = message

  errorTimer = setTimeout(() => {
    errorMessage.value = ''
  }, 3000)

}

// Show Success

function showSuccess(message: string): void {

  if (isUnmounted) return

  clearTimeout(successTimer)
  clearTimeout(errorTimer)

  errorMessage.value = ''

  successMessage.value = message

  successTimer = setTimeout(() => {
    successMessage.value = ''
  }, 3000)

}

// Validation

function validateForm(): boolean {

  if (!form.name.trim()) {
    showError('Full name is required.')
    return false
  }

  if (!form.email.trim()) {
    showError('Email address is required.')
    return false
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(form.email.trim())) {
    showError('Please enter a valid email address.')
    return false
  }

  if (!form.password) {
    showError('Password is required.')
    return false
  }

  if (form.password.length < 8) {
    showError('Password must contain at least 8 characters.')
    return false
  }

  if (!form.password_confirmation) {
    showError('Please confirm your password.')
    return false
  }

  if (form.password !== form.password_confirmation) {
    showError('Passwords do not match.')
    return false
  }

  return true

}

// Register Handler

async function handleRegister(): Promise<void> {

  if (authStore.isLoading) return

  clearTimeout(errorTimer)
  clearTimeout(successTimer)

  errorMessage.value = ''
  successMessage.value = ''

  if (!validateForm()) return

  try {

    await authStore.register({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      password_confirmation: form.password_confirmation,
    })

    showSuccess('Your account has been created successfully!')

  } catch (error) {

    if (axios.isAxiosError<ApiErrorResponse>(error)) {

      const status = error.response?.status
      const errors = error.response?.data?.errors

      if (!error.response) {

        showError('Unable to connect to the server.')

      } else if (status === 422) {

        if (errors?.email) {

          showError('Please check your email address. It may already be registered.')

        } else if (errors?.password) {

          showError('Your password does not meet the requirements.')

        } else if (errors?.name) {

          showError('Please enter a valid full name.')

        } else {

          showError('Please check your registration information.')

        }

      } else if (status === 429) {

        showError('Too many attempts. Please try again later.')

      } else if (status && status >= 500) {

        showError('Something went wrong. Please try again later.')

      } else {

        showError('Unable to create your account.')

      }

    } else {

      showError('An unexpected error occurred.')

    }

  }

}

// Cleanup

onBeforeUnmount(() => {

  isUnmounted = true

  clearTimeout(errorTimer)
  clearTimeout(successTimer)

})
</script>

<template>
  <div>

    <!-- Heading -->
    <div class="mb-5">

      <span
        class="mb-3 inline-flex rounded-full
               bg-primary/10 px-3 py-1
               text-xs font-semibold text-primary"
      >
        GET STARTED
      </span>

      <h1
        class="text-3xl font-bold
               tracking-tight text-content"
      >
        Create your account
      </h1>

      <p class="mt-2 text-sm leading-relaxed text-muted">
        Start organizing your work and collaborating
        with your team today.
      </p>

    </div>

    <!-- Register Form -->
    <form
      class="space-y-3"
      novalidate
      :aria-busy="authStore.isLoading"
      @submit.prevent="handleRegister"
    >

      <!-- Error Alert -->
      <Transition name="message-alert">

        <div
          v-if="errorMessage"
          role="alert"
          class="flex items-center gap-2
                rounded-input border border-error/20
                bg-error/5 px-4 py-3
                text-sm text-error"
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-5 shrink-0"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>

          <span>
            {{ errorMessage }}
          </span>

        </div>

      </Transition>

      <!-- Success Alert -->
      <Transition name="message-alert">

        <div
          v-if="successMessage"
          role="status"
          class="flex items-center gap-2
                 rounded-input border border-success/20
                 bg-success/5 px-4 py-3
                 text-sm text-success"
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-5 shrink-0"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="m8 12 3 3 5-6" />
          </svg>

          <span>
            {{ successMessage }}
          </span>

        </div>

      </Transition>

      <!-- Full Name -->
      <BaseInput
        v-model="form.name"
        label="Full name"
        name="name"
        type="text"
        placeholder="Enter your full name"
        autocomplete="name"
        size="md"
        required
      />

      <!-- Email -->
      <BaseInput
        v-model="form.email"
        label="Email address"
        name="email"
        type="email"
        placeholder="you@example.com"
        autocomplete="email"
        size="md"
        required
      />

      <!-- Password -->
      <BaseInput
        v-model="form.password"
        label="Password"
        name="password"
        type="password"
        placeholder="Create a password"
        autocomplete="new-password"
        size="md"
        required
      />

      <!-- Confirm Password -->
      <BaseInput
        v-model="form.password_confirmation"
        label="Confirm password"
        name="password_confirmation"
        type="password"
        placeholder="Confirm your password"
        autocomplete="new-password"
        size="md"
        required
      />

      <!-- Submit Button -->
      <BaseButton
        type="submit"
        size="lg"
        full-width
        :loading="authStore.isLoading"
        :disabled="authStore.isLoading"
        class="mt-2"
      >

        {{
          authStore.isLoading
            ? 'Creating account...'
            : 'Create account'
        }}

        <svg
          v-if="!authStore.isLoading"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="size-4"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>

      </BaseButton>

    </form>

    <!-- Login Link -->
    <p class="mt-5 text-center text-sm text-muted">

      Already have an account?

      <RouterLink
        to="/login"
        class="ml-1 font-semibold text-primary
               transition-colors hover:text-primary-hover"
      >
        Sign in
      </RouterLink>

    </p>

  </div>
</template>

<style scoped>

.message-alert-enter-active,
.message-alert-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.message-alert-enter-from,
.message-alert-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {

  .message-alert-enter-active,
  .message-alert-leave-active {
    transition: none;
  }

}

</style>