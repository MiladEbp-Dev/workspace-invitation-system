import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

import {
  getWorkspaces as getWorkspacesService,
  createWorkspace as createWorkspaceService,
  getWorkspaceDetails as getWorkspaceDetailsService,
  getWorkspaceMembers as getWorkspaceMembersService,
} from '@/services/workspace.service'

import type {
  Workspace,
  CreateWorkspaceForm,
  WorkspaceMember,
} from '@/services/workspace.service'

import type { ApiErrorResponse } from '@/services/api'

export const useWorkspaceStore = defineStore('workspace', () => {

  // Workspace List State

  const workspaces = ref<Workspace[]>([])
  const isLoading = ref<boolean>(false)
  const error = ref<string | null>(null)

  // Create Workspace State

  const isCreating = ref<boolean>(false)
  const createError = ref<string | null>(null)

  // Workspace Details State

  const workspaceDetails = ref<Workspace | null>(null)
  const isLoadingDetails = ref<boolean>(false)
  const detailsError = ref<string | null>(null)

  // Workspace Members State

  const workspaceMembers = ref<WorkspaceMember[]>([])
  const isLoadingMembers = ref<boolean>(false)
  const membersError = ref<string | null>(null)

  // Request Tracking

  let detailsRequestId = 0
  let membersRequestId = 0

  // Getters

  const totalWorkspaces = computed(() => {
    return workspaces.value.length
  })

  // Get Workspaces

  async function fetchWorkspaces(): Promise<void> {

    if (isLoading.value) return

    isLoading.value = true
    error.value = null

    try {

      const response = await getWorkspacesService()

      workspaces.value = response.data

    } catch (err) {

      if (axios.isCancel(err)) return

      if (axios.isAxiosError<ApiErrorResponse>(err)) {

        if (err.response?.status === 401) return

        error.value =
          err.response?.data?.message ||
          'Failed to retrieve workspaces.'

      } else {

        error.value = 'An unexpected error occurred.'

      }

    } finally {

      isLoading.value = false

    }

  }

  // Create Workspace

  async function createWorkspace(
    credentials: CreateWorkspaceForm
  ): Promise<boolean> {

    if (isCreating.value) return false

    isCreating.value = true
    createError.value = null

    try {

      await createWorkspaceService(credentials)

      await fetchWorkspaces()

      return true

    } catch (err) {

      if (axios.isCancel(err)) return false

      if (axios.isAxiosError<ApiErrorResponse>(err)) {

        if (err.response?.status === 401) return false

        createError.value =
          err.response?.data?.message ||
          'Failed to create workspace.'

      } else {

        createError.value = 'An unexpected error occurred.'

      }

      return false

    } finally {

      isCreating.value = false

    }

  }

  // Get Workspace Details

  async function fetchWorkspaceDetails(workspaceId: number): Promise<boolean> {

    const requestId = ++detailsRequestId

    isLoadingDetails.value = true
    detailsError.value = null
    workspaceDetails.value = null

    try {

      const response = await getWorkspaceDetailsService(workspaceId)

      if (requestId !== detailsRequestId) return false

      workspaceDetails.value = response.data

      return true

    } catch (err) {

      if (requestId !== detailsRequestId) return false

      if (axios.isCancel(err)) return false

      if (axios.isAxiosError<ApiErrorResponse>(err)) {

        if (err.response?.status === 401) return false

        detailsError.value =
          err.response?.data?.message ||
          'Failed to retrieve workspace details.'

      } else {

        detailsError.value = 'An unexpected error occurred.'

      }

      return false

    } finally {

      if (requestId === detailsRequestId) {
        isLoadingDetails.value = false
      }

    }

  }

  // Get Workspace Members

  async function fetchWorkspaceMembers(workspaceId: number): Promise<boolean> {

    const requestId = ++membersRequestId

    isLoadingMembers.value = true
    membersError.value = null
    workspaceMembers.value = []

    try {

      const response = await getWorkspaceMembersService(
        workspaceId
      )

      if (requestId !== membersRequestId) return false

      workspaceMembers.value = response.data

      return true

    } catch (err) {

      if (requestId !== membersRequestId) return false

      if (axios.isCancel(err)) return false

      if (axios.isAxiosError<ApiErrorResponse>(err)) {

        if (err.response?.status === 401) return false

        membersError.value =
          err.response?.data?.message ||
          'Failed to retrieve workspace members.'

      } else {

        membersError.value = 'An unexpected error occurred.'

      }

      return false

    } finally {

      if (requestId === membersRequestId) {
        isLoadingMembers.value = false
      }

    }

  }

  // Reset Workspace Details

  function clearWorkspaceDetails(): void {

    detailsRequestId++
    membersRequestId++

    workspaceDetails.value = null
    workspaceMembers.value = []

    detailsError.value = null
    membersError.value = null

    isLoadingDetails.value = false
    isLoadingMembers.value = false

  }

  // Reset All Workspace Data

  function clearWorkspaces(): void {

    workspaces.value = []

    error.value = null
    createError.value = null

    clearWorkspaceDetails()

  }

  return {

    // Workspace List

    workspaces,
    isLoading,
    error,
    totalWorkspaces,

    // Create Workspace

    isCreating,
    createError,

    // Workspace Details

    workspaceDetails,
    isLoadingDetails,
    detailsError,

    // Workspace Members

    workspaceMembers,
    isLoadingMembers,
    membersError,

    // Actions

    fetchWorkspaces,
    createWorkspace,
    fetchWorkspaceDetails,
    fetchWorkspaceMembers,

    // Reset Actions

    clearWorkspaceDetails,
    clearWorkspaces,

  }

})