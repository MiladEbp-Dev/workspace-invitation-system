import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

import {
  getWorkspaceInvitations as getWorkspaceInvitationsService,
  createInvitation as createInvitationService,
  revokeInvitation as revokeInvitationService,
  getReceivedInvitations as getReceivedInvitationsService,
  acceptInvitation as acceptInvitationService,
} from '@/services/invitation.service'

import type {
  Invitation,
  CreateInvitationForm,
  CreatedInvitation,
  RevokeInvitationResponse,
  ReceivedInvitation,
  AcceptInvitationForm,
  AcceptedInvitation,
} from '@/services/invitation.service'

import type { ApiErrorResponse } from '@/services/api'

export const useInvitationStore = defineStore('invitation', () => {

  // State

  const invitations = ref<Invitation[]>([])

  const isLoading = ref<boolean>(false)

  const error = ref<string | null>(null)

  // Create Invitation State

  const isCreating = ref<boolean>(false)

  const createError = ref<string | null>(null)

  // Revoke Invitation State

  const isRevoking = ref<boolean>(false)

  const revokeError = ref<string | null>(null)

  // Received Invitations State

  const receivedInvitations = ref<ReceivedInvitation[]>([])

  const isLoadingReceived = ref<boolean>(false)

  const receivedError = ref<string | null>(null)

  // Accept Invitation State

  const isAccepting = ref<boolean>(false)

  const acceptError = ref<string | null>(null)

  // Request Tracking

  let requestId = 0

  let receivedRequestId = 0

  let acceptRequestId = 0

  // Getters

  const totalInvitations = computed(() => {
    return invitations.value.length
  })

  const totalReceivedInvitations = computed(() => {
    return receivedInvitations.value.length
  })

  // Get Workspace Invitations

  async function fetchInvitations(
    workspaceId: number
  ): Promise<void> {

    const currentRequestId = ++requestId

    isLoading.value = true

    error.value = null

    invitations.value = []

    try {

      const response = await getWorkspaceInvitationsService(
        workspaceId
      )

      if (currentRequestId !== requestId) return

      invitations.value = response.data

    } catch (err) {

      if (currentRequestId !== requestId) return

      if (axios.isCancel(err)) return

      if (axios.isAxiosError<ApiErrorResponse>(err)) {

        if (err.response?.status === 401) return

        error.value =
          err.response?.data?.message ||
          'Failed to retrieve invitations.'

      } else {

        error.value = 'An unexpected error occurred.'

      }

    } finally {

      if (currentRequestId === requestId) {

        isLoading.value = false

      }

    }

  }

  // Create Invitation

  async function createInvitation(
    workspaceId: number,
    credentials: CreateInvitationForm
  ): Promise<CreatedInvitation | null> {

    if (isCreating.value) return null

    isCreating.value = true

    createError.value = null

    try {

      const response = await createInvitationService(
        workspaceId,
        credentials
      )

      return response.data

    } catch (err) {

      if (axios.isCancel(err)) return null

      if (axios.isAxiosError<ApiErrorResponse>(err)) {

        if (err.response?.status === 401) return null

        createError.value =
          err.response?.data?.errors?.email?.[0] ||
          err.response?.data?.message ||
          'Failed to create invitation.'

      } else {

        createError.value = 'An unexpected error occurred.'

      }

      return null

    } finally {

      isCreating.value = false

    }

  }

  // Revoke Invitation

  async function revokeInvitation(
    workspaceId: number,
    invitationId: number
  ): Promise<RevokeInvitationResponse | null> {

    if (isRevoking.value) return null

    isRevoking.value = true

    revokeError.value = null

    try {

      const response = await revokeInvitationService(
        workspaceId,
        invitationId
      )

      return response

    } catch (err) {

      if (axios.isCancel(err)) return null

      if (axios.isAxiosError<ApiErrorResponse>(err)) {

        if (err.response?.status === 401) return null

        revokeError.value =
          err.response?.data?.message ||
          'Failed to revoke invitation.'

      } else {

        revokeError.value = 'An unexpected error occurred.'

      }

      return null

    } finally {

      isRevoking.value = false

    }

  }

  // Get Received Invitations

  async function fetchReceivedInvitations(): Promise<void> {

    const currentRequestId = ++receivedRequestId

    isLoadingReceived.value = true

    receivedError.value = null

    receivedInvitations.value = []

    try {

      const response = await getReceivedInvitationsService()

      if (currentRequestId !== receivedRequestId) return

      receivedInvitations.value = response.data

    } catch (err) {

      if (currentRequestId !== receivedRequestId) return

      if (axios.isCancel(err)) return

      if (axios.isAxiosError<ApiErrorResponse>(err)) {

        if (err.response?.status === 401) return

        receivedError.value =
          err.response?.data?.message ||
          'Failed to retrieve received invitations.'

      } else {

        receivedError.value = 'An unexpected error occurred.'

      }

    } finally {

      if (currentRequestId === receivedRequestId) {

        isLoadingReceived.value = false

      }

    }

  }

  // Accept Invitation

  async function acceptInvitation(
    credentials: AcceptInvitationForm
  ): Promise<AcceptedInvitation | null> {

    if (isAccepting.value) return null

    const currentRequestId = ++acceptRequestId

    isAccepting.value = true

    acceptError.value = null

    try {

      const response = await acceptInvitationService(
        credentials
      )

      if (currentRequestId !== acceptRequestId) return null

      return response.data

    } catch (err) {

      if (currentRequestId !== acceptRequestId) return null

      if (axios.isCancel(err)) return null

      if (axios.isAxiosError<ApiErrorResponse>(err)) {

        if (err.response?.status === 401) return null

        acceptError.value =
          err.response?.data?.errors?.token?.[0] ||
          err.response?.data?.message ||
          'Failed to accept invitation.'

      } else {

        acceptError.value = 'An unexpected error occurred.'

      }

      return null

    } finally {

      if (currentRequestId === acceptRequestId) {

        isAccepting.value = false

      }

    }

  }

  // Clear Create Error

  function clearCreateError(): void {

    createError.value = null

  }

  // Clear Revoke Error

  function clearRevokeError(): void {

    revokeError.value = null

  }

  // Clear Received Error

  function clearReceivedError(): void {

    receivedError.value = null

  }

  // Clear Accept Error

  function clearAcceptError(): void {

    acceptError.value = null

  }

  // Reset Workspace Invitations State

  function clearInvitations(): void {

    requestId++

    invitations.value = []

    error.value = null

    isLoading.value = false

    clearCreateError()

    clearRevokeError()

  }

  // Reset Received Invitations State

  function clearReceivedInvitations(): void {

    receivedRequestId++

    acceptRequestId++

    receivedInvitations.value = []

    isLoadingReceived.value = false

    isAccepting.value = false

    clearReceivedError()

    clearAcceptError()

  }

  return {

    // State

    invitations,
    isLoading,
    error,

    isCreating,
    createError,

    isRevoking,
    revokeError,

    receivedInvitations,
    isLoadingReceived,
    receivedError,

    isAccepting,
    acceptError,

    // Getters

    totalInvitations,
    totalReceivedInvitations,

    // Actions

    fetchInvitations,
    createInvitation,
    revokeInvitation,
    fetchReceivedInvitations,
    acceptInvitation,

    clearInvitations,
    clearCreateError,
    clearRevokeError,

    clearReceivedInvitations,
    clearReceivedError,
    clearAcceptError,

  }

})