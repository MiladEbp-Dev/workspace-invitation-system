import api from './api'

import type { ApiResponse } from './api'
import type { User } from './auth.service'

/* Types */

export interface Workspace {
  id: number
  name: string
  owner_id: number
  created_at: string
  updated_at: string
  owner: User
}

export interface CreateWorkspaceForm {
  name: string
}

export type CreatedWorkspace = Omit<Workspace, 'owner'>

export interface WorkspaceMember {
  id: number
  name: string
  email: string
  role: 'owner' | 'member'
}

export interface WorkspaceDataResponse<T> {
  data: T
}

/* Get Workspaces */

export async function getWorkspaces():
  Promise<ApiResponse<Workspace[]>> {

  const response = await api.get<ApiResponse<Workspace[]>>(
    '/workspaces'
  )

  return response.data
}

/* Create Workspace */

export async function createWorkspace(
  credentials: CreateWorkspaceForm
): Promise<ApiResponse<CreatedWorkspace>> {

  const response = await api.post<ApiResponse<CreatedWorkspace>>(
    '/workspaces',
    credentials
  )

  return response.data
}

/* Get Workspace Details */

export async function getWorkspaceDetails(
  workspaceId: number
): Promise<WorkspaceDataResponse<Workspace>> {

  const response = await api.get<WorkspaceDataResponse<Workspace>>(
    `/workspaces/${workspaceId}`
  )

  return response.data
}

/* Get Workspace Members */

export async function getWorkspaceMembers(
  workspaceId: number
): Promise<WorkspaceDataResponse<WorkspaceMember[]>> {

  const response = await api.get<WorkspaceDataResponse<WorkspaceMember[]>>(
    `/workspaces/${workspaceId}/members`
  )

  return response.data
}