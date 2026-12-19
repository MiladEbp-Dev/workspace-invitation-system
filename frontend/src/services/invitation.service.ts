import api from './api'

import type { ApiResponse } from './api'
import type { User } from './auth.service'

// Types

export type InvitationStatus =
  | 'pending'
  | 'accepted'
  | 'revoked'

export interface Invitation {

  id: number

  workspace_id: number

  invited_user_id: number

  invited_by: number

  status: InvitationStatus

  expires_at: string

  accepted_at: string | null

  revoked_at: string | null

  created_at: string

  updated_at: string

  invited_user: User

}

export interface InvitationDataResponse<T> {

  data: T

}

// Create Invitation Types

export interface CreateInvitationForm {

  email: string

}

export interface CreatedInvitation {

  id: number

  workspace_id: number

  invited_user: User

  status: InvitationStatus

  expires_at: string

  token: string

}

// Revoke Invitation Types

export interface RevokeInvitationResponse {

  message: string

}

// Received Invitation Types

export interface ReceivedInvitation {

  id: number

  workspace_id: number

  workspace: {

    id: number

    name: string

    owner_id: number

    owner: User

  }

  invited_by: User

  status: InvitationStatus

  created_at: string

  expires_at: string

  token: string

}

// Accept Invitation Types

export interface AcceptInvitationForm {

  token: string

}

export interface AcceptedInvitation {

  workspace_id: number

}

// Get Workspace Invitations

export async function getWorkspaceInvitations(
  workspaceId: number
): Promise<InvitationDataResponse<Invitation[]>> {

  const response = await api.get<
    InvitationDataResponse<Invitation[]>
  >(
    `/workspaces/${workspaceId}/invitations`
  )

  return response.data

}

// Create Invitation

export async function createInvitation(
  workspaceId: number,
  credentials: CreateInvitationForm
): Promise<ApiResponse<CreatedInvitation>> {

  const response = await api.post<
    ApiResponse<CreatedInvitation>
  >(
    `/workspaces/${workspaceId}/invitations`,
    credentials
  )

  return response.data

}

// Revoke Invitation

export async function revokeInvitation(
  workspaceId: number,
  invitationId: number
): Promise<RevokeInvitationResponse> {

  const response = await api.delete<
    RevokeInvitationResponse
  >(
    `/workspaces/${workspaceId}/invitations/${invitationId}`
  )

  return response.data

}

// Get Received Invitations

export async function getReceivedInvitations():
  Promise<ApiResponse<ReceivedInvitation[]>> {

  const response = await api.get<
    ApiResponse<ReceivedInvitation[]>
  >(
    '/invitations/received'
  )

  return response.data

}

// Accept Invitation

export async function acceptInvitation(
  credentials: AcceptInvitationForm
): Promise<ApiResponse<AcceptedInvitation>> {

  const response = await api.post<
    ApiResponse<AcceptedInvitation>
  >(
    '/invitations/accept',
    credentials
  )

  return response.data

}