<script setup lang="ts">

import { computed, ref, watch } from 'vue'

import BaseModal from '@/components/BaseModal.vue'


/* ========================================
   Types
======================================== */

type WorkspaceRole = 'owner' | 'member'

type WorkspaceTab = 'overview' | 'members'

interface WorkspaceOwner {
  id: number
  name: string
  email: string
}

interface Workspace {
  id: number
  name: string
  owner_id: number
  created_at: string
  updated_at: string
  owner: WorkspaceOwner
}

interface WorkspaceMember {
  id: number
  name: string
  email: string
  role: WorkspaceRole
}


/* ========================================
   Props & Model
======================================== */

const props = defineProps<{
  workspace: Workspace | null
  role: WorkspaceRole
  members: WorkspaceMember[]
  isLoadingDetails?: boolean
  detailsError?: string | null
  isLoadingMembers?: boolean
  membersError?: string | null
}>()

const emit = defineEmits<{
  retryDetails: []
  retryMembers: []
}>()

const isOpen = defineModel<boolean>({
  required: true,
})


/* ========================================
   State
======================================== */

const activeTab = ref<WorkspaceTab>('overview')


/* ========================================
   Computed
======================================== */

const isOwner = computed(() => {
  return props.role === 'owner'
})

const workspaceInitial = computed(() => {

  return props.workspace?.name
    .trim()
    .charAt(0)
    .toUpperCase() || 'W'

})


/* ========================================
   Helpers
======================================== */

function getInitial(name: string): string {

  return name.trim().charAt(0).toUpperCase() || '?'

}

function formatDate(value: string): string {

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return '—'
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)

}


/* ========================================
   Actions
======================================== */

function changeTab(tab: WorkspaceTab): void {

  if (tab === 'members' && !isOwner.value) {
    return
  }

  activeTab.value = tab

}

function closeModal(): void {

  isOpen.value = false

}


/* ========================================
   Watchers
======================================== */

watch(
  [
    isOpen,
    () => props.workspace?.id,
    isOwner,
  ],
  () => {

    activeTab.value = 'overview'

  },
)

</script>

<template>

  <BaseModal
    v-model="isOpen"
    title="Workspace Details"
    size="lg"
  >

    <div v-if="isLoadingDetails" class="members-empty" role="status">
      <span class="request-spinner" aria-hidden="true"></span>
      <h4>Loading workspace details...</h4>
      <p>Please wait a moment.</p>
    </div>

    <div v-else-if="detailsError" class="members-empty" role="alert">
      <h4>Unable to load workspace details</h4>
      <p>{{ detailsError }}</p>
      <button type="button" class="close-button retry-button" @click="emit('retryDetails')">Try Again</button>
    </div>

    <div
      v-else-if="workspace"
      class="workspace-details"
    >

      <!-- =================================
           Header
      ================================== -->

      <header class="details-header">

        <div class="workspace-icon-wrapper">

          <div class="workspace-icon">

            {{ workspaceInitial }}

          </div>

        </div>

        <div class="header-information">

          <span class="header-eyebrow">
            WORKSPACE DETAILS
          </span>

          <h2>{{ workspace.name }}</h2>

          <p>
            View workspace information and membership.
          </p>

        </div>

        <span
          class="role-badge header-role"
          :class="`role-badge--${role}`"
        >

          <svg
            v-if="isOwner"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m2 7 5 4 5-7 5 7 5-4-2 12H4L2 7Z" />
          </svg>

          <svg
            v-else
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="3" />
            <path d="M5 20v-2a7 7 0 0 1 14 0v2" />
          </svg>

          {{ isOwner ? 'Owner' : 'Member' }}

        </span>

      </header>


      <!-- =================================
           Navigation
      ================================== -->

      <nav
        class="details-tabs"
        aria-label="Workspace details sections"
      >

        <button
          type="button"
          class="tab-button"
          :class="{
            'tab-active': activeTab === 'overview',
          }"
          :aria-pressed="activeTab === 'overview'"
          @click="changeTab('overview')"
        >

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>

          Overview

        </button>

        <button
          v-if="isOwner"
          type="button"
          class="tab-button"
          :class="{
            'tab-active': activeTab === 'members',
          }"
          :aria-pressed="activeTab === 'members'"
          @click="changeTab('members')"
        >

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="7" r="3" />
            <path d="M2 20v-2a7 7 0 0 1 14 0v2" />
            <path d="M16 4a3 3 0 0 1 0 6M22 20v-2a6 6 0 0 0-4-5.7" />
          </svg>

          Members

          <span v-if="!isLoadingMembers && !membersError" class="tab-count">
            {{ members.length }}
          </span>

        </button>

      </nav>


      <!-- =================================
           Tab Content
      ================================== -->

      <Transition
        name="tab-content"
        mode="out-in"
      >

        <!-- Overview -->

        <section
          v-if="activeTab === 'overview'"
          key="overview"
          class="overview-content"
        >

          <div class="section-heading">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5M12 8h.01" />
            </svg>

            <h3>Workspace Information</h3>

          </div>


          <!-- Information Grid -->

          <div class="information-grid">

            <div class="information-card">

              <span class="information-label">
                Workspace Name
              </span>

              <strong class="information-value">
                {{ workspace.name }}
              </strong>

            </div>

            <div class="information-card">

              <span class="information-label">
                Your Role
              </span>

              <span
                class="role-badge"
                :class="`role-badge--${role}`"
              >
                {{ isOwner ? 'Owner' : 'Member' }}
              </span>

            </div>

            <div class="information-card">

              <span class="information-label">
                Created At
              </span>

              <strong class="information-value">
                {{ formatDate(workspace.created_at) }}
              </strong>

            </div>

            <div class="information-card">

              <span class="information-label">
                Last Updated
              </span>

              <strong class="information-value">
                {{ formatDate(workspace.updated_at) }}
              </strong>

            </div>

          </div>


          <!-- Workspace Owner -->

          <div class="section-heading owner-heading">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m2 7 5 4 5-7 5 7 5-4-2 12H4L2 7Z" />
            </svg>

            <h3>Workspace Owner</h3>

          </div>

          <div class="owner-card">

            <div class="owner-avatar">

              {{ getInitial(workspace.owner.name) }}

            </div>

            <div class="owner-information">

              <strong>
                {{ workspace.owner.name }}
              </strong>

              <span>
                {{ workspace.owner.email }}
              </span>

            </div>

            <span class="role-badge role-badge--owner">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m2 7 5 4 5-7 5 7 5-4-2 12H4L2 7Z" />
              </svg>

              Owner

            </span>

          </div>

        </section>


        <!-- Members -->

        <section
          v-else-if="activeTab === 'members' && isOwner"
          key="members"
          class="members-content"
        >

          <div class="members-heading">

            <div>

              <h3>Workspace Members</h3>

              <p>
                People who have access to this workspace.
              </p>

            </div>

            <span v-if="!isLoadingMembers && !membersError" class="members-count">
              {{ members.length }} Members
            </span>

          </div>


          <!-- Members Table -->

          <div v-if="isLoadingMembers" class="members-empty" role="status">
            <span class="request-spinner" aria-hidden="true"></span>
            <h4>Loading members...</h4>
            <p>Please wait a moment.</p>
          </div>

          <div v-else-if="membersError" class="members-empty" role="alert">
            <h4>Unable to load members</h4>
            <p>{{ membersError }}</p>
            <button type="button" class="close-button retry-button" @click="emit('retryMembers')">Try Again</button>
          </div>

          <div
            v-else-if="members.length"
            class="members-table-container"
          >

            <table class="members-table">

              <thead>

                <tr>

                  <th scope="col">Member</th>

                  <th scope="col">Role</th>

                </tr>

              </thead>

              <tbody>

                <tr
                  v-for="member in members"
                  :key="member.id"
                >

                  <td>

                    <div class="member-profile">

                      <div
                        class="member-avatar"
                        :class="{
                          'member-avatar--owner':
                            member.role === 'owner',
                        }"
                      >

                        {{ getInitial(member.name) }}

                      </div>

                      <div class="member-information">

                        <strong>{{ member.name }}</strong>

                        <span>{{ member.email }}</span>

                      </div>

                    </div>

                  </td>

                  <td>

                    <span
                      class="role-badge"
                      :class="`role-badge--${member.role}`"
                    >

                      {{ member.role === 'owner'
                        ? 'Owner'
                        : 'Member'
                      }}

                    </span>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>


          <!-- Members Empty State -->

          <div
            v-else
            class="members-empty"
          >

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="7" r="3" />
              <path d="M2 20v-2a7 7 0 0 1 14 0v2" />
              <path d="M16 4a3 3 0 0 1 0 6M22 20v-2a6 6 0 0 0-4-5.7" />
            </svg>

            <h4>No members to display</h4>

            <p>
              Workspace members will appear here.
            </p>

          </div>

        </section>

      </Transition>

    </div>


    <div v-else class="members-empty" role="status">
      <h4>Workspace details unavailable</h4>
      <button type="button" class="close-button retry-button" @click="emit('retryDetails')">Try Again</button>
    </div>

    <!-- Footer -->

    <template #footer>

      <button
        type="button"
        class="close-button"
        @click="closeModal"
      >

        Close

      </button>

    </template>

  </BaseModal>

</template>

<style scoped>

/* ========================================
   Details Container
======================================== */

.workspace-details {
  display: flex;
  flex-direction: column;

  gap: 22px;

  width: 100%;
  min-width: 0;
}


/* ========================================
   Header
======================================== */

.details-header {
  display: flex;
  align-items: center;

  gap: 16px;

  padding-right: 36px;
}

.workspace-icon-wrapper {
  display: grid;
  place-items: center;

  width: 76px;
  height: 76px;

  flex-shrink: 0;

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

.workspace-icon {
  display: grid;
  place-items: center;

  width: 58px;
  height: 58px;

  border: 1px solid rgb(255 255 255 / 80%);
  border-radius: 16px;

  background: linear-gradient(
    145deg,
    #ffffff,
    #ddd6fe,
    #a78bfa
  );

  color: #6d28d9;

  font-size: 30px;
  font-weight: 750;

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 80%),
    0 4px 12px rgb(109 40 217 / 18%);
}

.header-information {
  flex: 1;

  min-width: 0;
}

.header-eyebrow {
  color: #8b5cf6;

  font-size: 9px;
  font-weight: 700;

  letter-spacing: .13em;
}

.header-information h2 {
  margin: 4px 0 0;

  color: var(--color-content);

  font-size: 25px;
  font-weight: 750;

  letter-spacing: -.04em;

  overflow-wrap: anywhere;
}

.header-information p {
  margin: 6px 0 0;

  color: var(--color-muted);

  font-size: 12px;
  line-height: 1.6;
}


/* ========================================
   Role Badges
======================================== */

.role-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  align-self: flex-start;

  gap: 5px;

  width: fit-content;
  min-height: 25px;

  padding: 3px 10px;

  border: 1px solid transparent;
  border-radius: 8px;

  font-size: 11px;
  font-weight: 650;

  white-space: nowrap;
}

.role-badge svg {
  width: 13px;
  height: 13px;
}

.role-badge--owner {
  border-color: rgb(167 139 250 / 15%);

  background: rgb(139 92 246 / 10%);

  color: #7c3aed;
}

.role-badge--member {
  border-color: rgb(96 165 250 / 15%);

  background: rgb(59 130 246 / 10%);

  color: #2563eb;
}

.header-role {
  align-self: center;

  flex-shrink: 0;
}


/* ========================================
   Tabs
======================================== */

.details-tabs {
  display: flex;
  align-items: center;

  gap: 10px;

  padding: 5px;

  border: 1px solid rgb(255 255 255 / 85%);
  border-radius: 13px;

  background: rgb(224 231 255 / 40%);
}

.tab-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 8px;

  flex: 1;

  min-height: 39px;

  padding: 0 16px;

  border: 1px solid transparent;
  border-radius: 10px;

  background: transparent;

  color: var(--color-muted);

  font-size: 12px;
  font-weight: 600;

  transition:
    background 200ms ease,
    color 200ms ease,
    box-shadow 200ms ease;
}

.tab-button svg {
  width: 17px;
  height: 17px;
}

.tab-button:hover {
  background: rgb(255 255 255 / 45%);

  color: #6d28d9;
}

.tab-button.tab-active {
  border-color: rgb(255 255 255 / 95%);

  background: linear-gradient(
    145deg,
    #ffffff,
    #f5f3ff
  );

  color: #6d28d9;

  box-shadow:
    0 3px 10px rgb(79 70 229 / 10%);
}

.tab-count {
  display: grid;
  place-items: center;

  min-width: 20px;
  height: 20px;

  padding: 0 5px;

  border-radius: 6px;

  background: rgb(139 92 246 / 10%);

  color: #7c3aed;

  font-size: 10px;
  font-weight: 700;
}

.tab-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}


/* ========================================
   Overview
======================================== */

.overview-content {
  display: flex;
  flex-direction: column;

  gap: 14px;
}

.section-heading {
  display: flex;
  align-items: center;

  gap: 8px;
}

.section-heading svg {
  width: 18px;
  height: 18px;

  color: #8b5cf6;
}

.section-heading h3 {
  margin: 0;

  color: var(--color-content);

  font-size: 14px;
  font-weight: 700;
}


/* ========================================
   Information Grid
======================================== */

.information-grid {
  display: grid;

  grid-template-columns: repeat(
    2,
    minmax(0, 1fr)
  );

  gap: 12px;
}

.information-card {
  display: flex;
  flex-direction: column;
  justify-content: center;

  gap: 8px;

  min-height: 78px;

  padding: 13px 15px;

  border: 1px solid rgb(255 255 255 / 90%);
  border-radius: 12px;

  background: linear-gradient(
    145deg,
    rgb(255 255 255 / 85%),
    rgb(238 242 255 / 45%)
  );

  box-shadow:
    0 3px 10px rgb(79 70 229 / 4%);
}

.information-label {
  color: var(--color-muted);

  font-size: 11px;
  font-weight: 500;
}

.information-value {
  color: var(--color-content);

  font-size: 13px;
  font-weight: 650;

  overflow-wrap: anywhere;
}


/* ========================================
   Owner
======================================== */

.owner-heading {
  margin-top: 5px;
}

.owner-card {
  display: flex;
  align-items: center;

  gap: 12px;

  padding: 14px;

  border: 1px solid rgb(167 139 250 / 16%);
  border-radius: 13px;

  background: linear-gradient(
    135deg,
    rgb(237 233 254 / 75%),
    rgb(224 231 255 / 30%)
  );
}

.owner-avatar {
  display: grid;
  place-items: center;

  width: 45px;
  height: 45px;

  flex-shrink: 0;

  border: 1px solid rgb(255 255 255 / 60%);
  border-radius: 13px;

  background: linear-gradient(
    145deg,
    #c4b5fd,
    #8b5cf6,
    #4f46e5
  );

  color: #ffffff;

  font-size: 18px;
  font-weight: 700;

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 25%),
    0 4px 12px rgb(109 40 217 / 18%);
}

.owner-information {
  display: flex;
  flex-direction: column;

  gap: 5px;

  flex: 1;

  min-width: 0;
}

.owner-information strong {
  color: var(--color-content);

  font-size: 13px;
  font-weight: 650;

  overflow-wrap: anywhere;
}

.owner-information span {
  color: var(--color-muted);

  font-size: 11px;

  overflow-wrap: anywhere;
}

.owner-card .role-badge {
  align-self: center;
}


/* ========================================
   Members
======================================== */

.members-content {
  display: flex;
  flex-direction: column;

  gap: 16px;

  min-height: 280px;
}

.members-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 12px;
}

.members-heading h3 {
  margin: 0;

  color: var(--color-content);

  font-size: 14px;
  font-weight: 700;
}

.members-heading p {
  margin: 6px 0 0;

  color: var(--color-muted);

  font-size: 12px;
}

.members-count {
  padding: 6px 10px;

  border-radius: 8px;

  background: rgb(139 92 246 / 10%);

  color: #7c3aed;

  font-size: 11px;
  font-weight: 650;

  white-space: nowrap;
}


/* ========================================
   Members Table
======================================== */

.members-table-container {
  overflow-x: auto;

  border: 1px solid rgb(255 255 255 / 90%);
  border-radius: 13px;

  background: rgb(255 255 255 / 45%);
}

.members-table {
  width: 100%;

  border-collapse: collapse;

  text-align: left;
}

.members-table th {
  padding: 12px 15px;

  border-bottom: 1px solid rgb(148 163 184 / 12%);

  background: rgb(224 231 255 / 30%);

  color: var(--color-muted);

  font-size: 11px;
  font-weight: 600;
}

.members-table th:last-child,
.members-table td:last-child {
  width: 110px;
}

.members-table td {
  padding: 14px 15px;

  border-bottom: 1px solid rgb(148 163 184 / 10%);
}

.members-table tr:last-child td {
  border-bottom: none;
}

.members-table tbody tr {
  transition: background 200ms ease;
}

.members-table tbody tr:hover {
  background: rgb(139 92 246 / 4%);
}


/* ========================================
   Member Profile
======================================== */

.member-profile {
  display: flex;
  align-items: center;

  gap: 12px;
}

.member-avatar {
  display: grid;
  place-items: center;

  width: 39px;
  height: 39px;

  flex-shrink: 0;

  border: 1px solid rgb(255 255 255 / 70%);
  border-radius: 11px;

  background: linear-gradient(
    145deg,
    #eff6ff,
    #bfdbfe,
    #93c5fd
  );

  color: #2563eb;

  font-size: 15px;
  font-weight: 700;

  box-shadow:
    0 3px 10px rgb(37 99 235 / 10%);
}

.member-avatar--owner {
  background: linear-gradient(
    145deg,
    #f5f3ff,
    #ddd6fe,
    #a78bfa
  );

  color: #6d28d9;
}

.member-information {
  display: flex;
  flex-direction: column;

  gap: 5px;

  min-width: 0;
}

.member-information strong {
  color: var(--color-content);

  font-size: 12px;
  font-weight: 650;

  overflow-wrap: anywhere;
}

.member-information span {
  color: var(--color-muted);

  font-size: 11px;

  overflow-wrap: anywhere;
}


/* ========================================
   Members Empty State
======================================== */

.members-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  min-height: 200px;

  padding: 20px;

  border: 1px dashed rgb(167 139 250 / 30%);
  border-radius: 13px;

  text-align: center;
}

.members-empty svg {
  width: 35px;
  height: 35px;

  margin-bottom: 15px;

  color: #8b5cf6;
}

.members-empty h4 {
  margin: 0;

  color: var(--color-content);

  font-size: 14px;
  font-weight: 650;
}

.members-empty p {
  margin: 8px 0 0;

  color: var(--color-muted);

  font-size: 12px;
}


/* ========================================
   Footer Button
======================================== */

.close-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 95px;
  min-height: 42px;

  padding: 0 22px;

  border: 1px solid rgb(196 181 253 / 50%);
  border-radius: 11px;

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #6366f1,
    #4338ca
  );

  color: #ffffff;

  font-size: 12px;
  font-weight: 650;

  box-shadow:
    inset 0 1px 3px rgb(255 255 255 / 20%),
    0 5px 14px rgb(79 70 229 / 22%);

  transition:
    transform 200ms ease,
    box-shadow 200ms ease;
}

.close-button:hover {
  transform: translateY(-2px);

  box-shadow:
    0 8px 20px rgb(79 70 229 / 30%);
}

.close-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}


/* ========================================
   Tab Animation
======================================== */

.tab-content-enter-active,
.tab-content-leave-active {
  transition:
    opacity 150ms ease,
    transform 150ms ease;
}

.tab-content-enter-from {
  opacity: 0;

  transform: translateY(5px);
}

.tab-content-leave-to {
  opacity: 0;

  transform: translateY(-5px);
}


/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .workspace-icon-wrapper {
  border-color: rgb(167 139 250 / 18%);

  background: linear-gradient(
    145deg,
    #39316c,
    #27234e
  );
}

:global([data-theme='dark']) .workspace-icon {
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

:global([data-theme='dark']) .details-tabs {
  border-color: rgb(148 163 184 / 12%);

  background: rgb(15 23 42 / 45%);
}

:global([data-theme='dark']) .tab-button:hover {
  background: rgb(139 92 246 / 8%);

  color: #c4b5fd;
}

:global([data-theme='dark']) .tab-button.tab-active {
  border-color: rgb(167 139 250 / 20%);

  background: rgb(139 92 246 / 16%);

  color: #ddd6fe;

  box-shadow: none;
}

:global([data-theme='dark']) .information-card {
  border-color: rgb(148 163 184 / 12%);

  background: rgb(30 41 59 / 50%);

  box-shadow: none;
}

:global([data-theme='dark']) .owner-card {
  background: rgb(139 92 246 / 8%);
}

:global([data-theme='dark']) .role-badge--owner,
:global([data-theme='dark']) .members-count,
:global([data-theme='dark']) .tab-count {
  color: #c4b5fd;
}

:global([data-theme='dark']) .role-badge--member {
  color: #93c5fd;
}

:global([data-theme='dark']) .members-table-container {
  border-color: rgb(148 163 184 / 12%);

  background: rgb(15 23 42 / 20%);
}

:global([data-theme='dark']) .members-table th {
  background: rgb(30 41 59 / 60%);
}

:global([data-theme='dark']) .member-avatar {
  border-color: rgb(96 165 250 / 15%);

  background: linear-gradient(
    145deg,
    #1e3a8a,
    #1e40af
  );

  color: #bfdbfe;
}

:global([data-theme='dark']) .member-avatar--owner {
  border-color: rgb(167 139 250 / 15%);

  background: linear-gradient(
    145deg,
    #5b21b6,
    #433878
  );

  color: #ddd6fe;
}


/* ========================================
   Responsive
======================================== */

@media (max-width: 640px) {

  .workspace-details {
    gap: 18px;
  }

  .details-header {
    flex-wrap: wrap;

    gap: 12px;
  }

  .workspace-icon-wrapper {
    width: 60px;
    height: 60px;

    border-radius: 17px;
  }

  .workspace-icon {
    width: 46px;
    height: 46px;

    font-size: 24px;
  }

  .header-information h2 {
    font-size: 20px;
  }

  .header-information p {
    font-size: 11px;
  }

  .header-role {
    margin-left: 72px;
  }

  .information-grid {
    gap: 8px;
  }

  .information-card {
    padding: 12px;
  }

  .members-heading {
    flex-wrap: wrap;
  }

  .members-table th,
  .members-table td {
    padding: 12px 10px;
  }

}

@media (max-width: 380px) {

  .information-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .owner-card {
    flex-wrap: wrap;
  }

  .tab-button {
    padding: 0 8px;
  }

}


/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .tab-button,
  .close-button,
  .members-table tbody tr,
  .tab-content-enter-active,
  .tab-content-leave-active {
    transition: none;
  }

  .close-button:hover {
    transform: none;
  }

}

.retry-button {
  margin-top: 16px;
}

.request-spinner {
  width: 30px;
  height: 30px;
  margin-bottom: 15px;
  border: 3px solid rgb(139 92 246 / 25%);
  border-top-color: var(--color-primary, #8b5cf6);
  border-radius: 50%;
  animation: request-spin .8s linear infinite;
}

@keyframes request-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .request-spinner { animation: none; }
}

</style>