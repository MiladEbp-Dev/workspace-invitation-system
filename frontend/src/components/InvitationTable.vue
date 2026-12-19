<script setup lang="ts">

/* ========================================
   Types
======================================== */

type Status =
  | 'pending'
  | 'accepted'
  | 'revoked'
  | 'expired'

interface Row {
  id: number

  invited_user: {
    id: number
    name: string
    email: string
  }

  status: Status
  expires_at: string
}


/* ========================================
   Props & Emits
======================================== */

defineProps<{
  workspaceName: string
  invitations: Row[]
  total: number
}>()

const emit = defineEmits<{
  revoke: [id: number]
}>()


/* ========================================
   Date Formatter
======================================== */

function formatDate(value: string): string {

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))

}

function formatTime(value: string): string {

  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(value))

}

</script>


<template>

  <section class="table-panel">

    <!-- Fixed Table Header -->

    <header class="table-header">

      <div>

        <h2>Workspace Invitations</h2>

        <p>
          Invitations for {{ workspaceName }}.
        </p>

      </div>

      <span class="count">
        {{ total }} Invitations
      </span>

    </header>


    <!-- Scrollable Table -->

    <div
      v-if="invitations.length"
      class="table-scroll"
      tabindex="0"
      role="region"
      aria-label="Workspace invitations table"
    >

      <table>

        <!-- Sticky Column Headers -->

        <thead>

          <tr>

            <th scope="col">Invited User</th>

            <th scope="col">Status</th>

            <th scope="col">Expires At</th>

            <th scope="col">Actions</th>

          </tr>

        </thead>


        <!-- Table Rows -->

        <tbody>

          <tr
            v-for="invitation in invitations"
            :key="invitation.id"
          >

            <!-- Invited User -->

            <td>

              <div class="person">

                <span class="avatar">

                  {{
                    invitation.invited_user.name
                      .charAt(0)
                      .toUpperCase()
                  }}

                </span>

                <div>

                  <strong>
                    {{ invitation.invited_user.name }}
                  </strong>

                  <p>
                    {{ invitation.invited_user.email }}
                  </p>

                </div>

              </div>

            </td>


            <!-- Status -->

            <td>

              <span
                class="status"
                :class="invitation.status"
              >
                {{ invitation.status }}
              </span>

            </td>


            <!-- Expiration Date -->

            <td>

              <time class="expiration-date" :datetime="invitation.expires_at">
                <span>{{ formatDate(invitation.expires_at) }}</span>
                <span class="expiration-time">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"
                    aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  {{ formatTime(invitation.expires_at) }}
                </span>
              </time>

            </td>


            <!-- Actions -->

            <td>

              <button
                v-if="invitation.status === 'pending'"
                type="button"
                class="revoke"
                @click="emit('revoke', invitation.id)"
              >
                Revoke
              </button>

              <span
                v-else
                class="muted"
              >
                —
              </span>

            </td>

          </tr>

        </tbody>

      </table>

    </div>


    <!-- No Results -->

    <div
      v-else
      class="no-results"
    >

      No invitations match your search or filters.

    </div>

  </section>

</template>


<style scoped>

/* ========================================
   Table Panel
======================================== */

.table-panel {
  display: flex;
  flex-direction: column;

  flex: 1 1 0;

  width: 100%;

  min-width: 0;
  min-height: 0;

  padding: 20px;

  border: 1px solid #ffffffdf;
  border-radius: 18px;

  background: #ffffffa8;

  box-shadow:
    0 5px 20px #4f46e50c;

  overflow: hidden;
}


/* ========================================
   Fixed Table Header
======================================== */

.table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  flex-shrink: 0;

  gap: 12px;

  margin-bottom: 16px;
}

h2 {
  font-size: 17px;
  font-weight: 700;

  color: var(--color-content);
}

p {
  margin-top: 4px;

  font-size: 12px;

  color: var(--color-muted);
}

.count {
  padding: 6px 10px;

  border-radius: 20px;

  background: #e9ddff;

  color: #6d28d9;

  font-size: 11px;
  font-weight: 650;

  white-space: nowrap;
}


/* ========================================
   Scrollable Table Container
======================================== */

.table-scroll {
  position: relative;

  flex: 1 1 0;

  width: 100%;

  min-width: 0;
  min-height: 0;

  overflow-x: auto;
  overflow-y: auto;

  border-radius: 10px;

  overscroll-behavior: contain;

  scrollbar-width: thin;

  scrollbar-color:
    rgb(139 92 246 / 35%)
    transparent;
}

.table-scroll:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}


/* ========================================
   Custom Scrollbar
======================================== */

.table-scroll::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.table-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.table-scroll::-webkit-scrollbar-thumb {
  border-radius: 20px;

  background: rgb(139 92 246 / 35%);
}

.table-scroll::-webkit-scrollbar-thumb:hover {
  background: rgb(139 92 246 / 60%);
}

.table-scroll::-webkit-scrollbar-corner {
  background: transparent;
}


/* ========================================
   Table
======================================== */

table {
  width: 100%;

  min-width: 580px;

  border-collapse: separate;
  border-spacing: 0;

  text-align: left;

  font-size: 13px;

  color: var(--color-content);
}


/* ========================================
   Sticky Column Headers
======================================== */

thead th {
  position: sticky;

  top: 0;

  z-index: 2;

  padding: 12px 16px;

  background: #eef0fc;

  color: var(--color-muted);

  font-size: 12px;
  font-weight: 650;

  white-space: nowrap;

  box-shadow:
    0 1px 0 rgb(148 163 184 / 12%);
}

thead th:first-child {
  border-top-left-radius: 8px;
}

thead th:last-child {
  border-top-right-radius: 8px;
}


/* ========================================
   Table Rows
======================================== */

td {
  padding: 13px 16px;

  border-bottom:
    1px solid #94a3b822;

  vertical-align: middle;
}

tbody tr:last-child td {
  border-bottom: 0;
}

tbody tr {
  transition:
    background 180ms ease;
}

tbody tr:hover {
  background: rgb(99 102 241 / 4%);
}

td time {
  white-space: nowrap;
}

.expiration-date {
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  font-weight: 600;
}

.expiration-time {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--color-muted);
  font-size: 11px;
  font-weight: 400;
}

.expiration-time svg {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}


/* ========================================
   Invited User
======================================== */

.person {
  display: flex;
  align-items: center;

  gap: 12px;
}

.avatar {
  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 38px;
  height: 38px;

  border-radius: 11px;

  background: linear-gradient(
    145deg,
    #ffffff,
    #ddd0ff
  );

  color: #6d28d9;

  font-weight: 750;
}

.person strong {
  font-size: 13px;
}

.person p {
  font-size: 11px;
}


/* ========================================
   Invitation Status
======================================== */

.status {
  display: inline-block;

  padding: 5px 10px;

  border-radius: 20px;

  font-size: 11px;
  font-weight: 650;

  text-transform: capitalize;

  white-space: nowrap;
}

.pending {
  background: #fef3c7;

  color: #92400e;
}

.accepted {
  background: #d1fae5;

  color: #065f46;
}

.revoked {
  background: #fee2e2;

  color: #991b1b;
}

.expired {
  background: #e2e8f0;

  color: #475569;
}


/* ========================================
   Revoke Button
======================================== */

.revoke {
  padding: 6px 12px;

  border: 1px solid #fda4af;
  border-radius: 8px;

  background: #fff1f2;

  color: #be123c;

  font-size: 12px;
  font-weight: 600;

  transition:
    background 180ms ease,
    border-color 180ms ease;
}

.revoke:hover {
  background: #ffe4e6;
}

.revoke:focus-visible {
  outline: 2px solid #be123c;

  outline-offset: 2px;
}


/* ========================================
   Empty Results
======================================== */

.muted,
.no-results {
  color: var(--color-muted);
}

.no-results {
  display: flex;
  align-items: center;
  justify-content: center;

  flex: 1;

  min-height: 100px;

  padding: 35px 10px;

  text-align: center;

  font-size: 13px;
}


/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .table-panel {
  background: #1e293bb3;

  border-color: #475569;
}

:global([data-theme='dark']) thead th {
  background: #28334d;

  color: var(--color-muted);

  box-shadow:
    0 1px 0 rgb(148 163 184 / 12%);
}

:global([data-theme='dark']) .avatar {
  background: #373063;

  color: #c4b5fd;
}

:global([data-theme='dark']) .count {
  background: rgb(139 92 246 / 18%);

  color: #c4b5fd;
}

:global([data-theme='dark']) tbody tr:hover {
  background: rgb(139 92 246 / 8%);
}

:global([data-theme='dark']) .revoke {
  background: rgb(190 18 60 / 12%);

  border-color: rgb(251 113 133 / 35%);

  color: #fda4af;
}

:global([data-theme='dark']) .revoke:hover {
  background: rgb(190 18 60 / 22%);
}


/* ========================================
   Responsive
======================================== */

@media (max-width: 1023px),
       (max-height: 650px) {

  .table-panel {
    flex: none;
  }

  .table-scroll {
    flex: none;

    max-height: 420px;
  }

}

@media (max-width: 640px) {

  .table-panel {
    padding: 14px;

    border-radius: 14px;
  }

  .table-header {
    margin-bottom: 12px;
  }

  h2 {
    font-size: 15px;
  }

  .count {
    font-size: 10px;
  }

  thead th {
    padding: 10px 12px;
  }

  td {
    padding: 11px 12px;
  }

}


/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  tbody tr,
  .revoke {
    transition: none;
  }

}

</style>