<script setup lang="ts">

import { reactive, ref, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'

import { useAuthStore } from '@/stores/auth.store'

import type { LoginForm } from '@/services/auth.service'
import type { ApiErrorResponse } from '@/services/api'


// Auth Store

const authStore = useAuthStore()


// Router

const router = useRouter()


// Form State

const form = reactive<LoginForm>({
  email: '',
  password: '',
})


// Error State

const errorMessage = ref<string>('')

let errorTimer: ReturnType<typeof setTimeout> | undefined

let isUnmounted = false


// Show Error

function showError(message: string): void {

  if (isUnmounted) return

  clearTimeout(errorTimer)

  errorMessage.value = message

  errorTimer = setTimeout(() => {
    errorMessage.value = ''
  }, 3000)
}


// Frontend Validation

function validateForm(): boolean {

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

  return true
}


// Login Handler

async function handleLogin(): Promise<void> {

  if (authStore.isLoading) return

  clearTimeout(errorTimer)

  errorMessage.value = ''

  // Frontend Validation

  if (!validateForm()) return

  try {

    await authStore.login({
      email: form.email.trim(),
      password: form.password,
    })

    // Redirect to Dashboard

    if (authStore.isAuthenticated && !isUnmounted) {

      await router.replace({
        name: 'dashboard',
      })

    }

  } catch (error) {

    // Backend Error Handling

    if (axios.isAxiosError<ApiErrorResponse>(error)) {

      const status = error.response?.status
      const message = error.response?.data?.message

      if (
        status === 422 &&
        message === 'The provided credentials are incorrect.'
      ) {

        showError('Invalid email or password. Please try again.')

      } else if (!error.response) {

        showError('Unable to connect to the server.')

      } else if (status === 429) {

        showError('Too many attempts. Please try again later.')

      } else if (status && status >= 500) {

        showError('Something went wrong. Please try again later.')

      } else {

        showError('Unable to sign in. Please check your information.')

      }

    } else {

      showError('An unexpected error occurred.')

    }
  }
}


// Lifecycle

onBeforeUnmount(() => {

  isUnmounted = true

  clearTimeout(errorTimer)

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
        WELCOME BACK
      </span>

      <h1
        class="text-3xl font-bold
               tracking-tight text-content"
      >
        Sign in to your account
      </h1>

      <p class="mt-2 text-sm leading-relaxed text-muted">
        Access your workspaces and continue
        collaborating with your team.
      </p>

    </div>


    <!-- Login Form -->

    <form
      class="space-y-3"
      novalidate
      :aria-busy="authStore.isLoading"
      @submit.prevent="handleLogin"
    >

      <!-- Error Alert -->

      <Transition name="error-alert">

        <div
          v-if="errorMessage"
          role="alert"
          class="rounded-input border border-error/20
                 bg-error/5 px-4 py-3
                 text-sm text-error"
        >
          {{ errorMessage }}
        </div>

      </Transition>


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
        placeholder="Enter your password"
        autocomplete="current-password"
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

        {{ authStore.isLoading ? 'Signing in...' : 'Sign in' }}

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


    <!-- Register Link -->

    <p class="mt-5 text-center text-sm text-muted">

      Don't have an account?

      <RouterLink
        to="/register"
        class="ml-1 font-semibold text-primary
               transition-colors hover:text-primary-hover"
      >
        Create an account
      </RouterLink>

    </p>

  </div>

</template>

<style scoped>

.error-alert-enter-active,
.error-alert-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.error-alert-enter-from,
.error-alert-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {

  .error-alert-enter-active,
  .error-alert-leave-active {
    transition: none;
  }

}

</style>