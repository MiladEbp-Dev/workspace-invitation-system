<script setup lang="ts">

import { computed } from 'vue'

type WorkspaceRole = 'owner' | 'member'

type WorkspaceVariant =
  | 'violet'
  | 'blue'
  | 'purple'
  | 'pink'

type WorkspaceMode = 'compact' | 'detailed'

const props = withDefaults(
  defineProps<{
    id: number
    name: string
    role: WorkspaceRole
    variant?: WorkspaceVariant
    mode?: WorkspaceMode
    ownerName?: string
    createdAt?: string
  }>(),
  {
    variant: 'violet',
    mode: 'compact',
  }
)

const emit = defineEmits<{
  open: [id: number]
}>()

const workspaceInitial = computed(() => {

  return props.name.trim().charAt(0).toUpperCase() || 'W'

})

const isOwner = computed(() => {

  return props.role === 'owner'

})

const formattedDate = computed(() => {
  if (!props.createdAt) return '—'
  const date = new Date(props.createdAt)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(date)
})

</script>

<template>

  <button
    type="button"
    class="workspace-card"
    :class="[`workspace-card--${variant}`, `workspace-card--${mode}`]"
    :aria-label="`View details for ${name}`"
    @click="emit('open', id)"
  >

    <!-- Ambient Lighting -->

    <span
      class="workspace-glow"
      aria-hidden="true"
    ></span>

    <!-- Workspace Information -->

    <span class="workspace-content">

      <!-- Workspace Glass Icon -->

      <span class="workspace-icon-wrapper">

        <span class="workspace-icon">

          {{ workspaceInitial }}

        </span>

      </span>

      <!-- Workspace Name -->

      <span class="workspace-information">

        <span
          class="workspace-name"
          :title="name"
        >

          {{ name }}

        </span>

        <span v-if="mode === 'compact'" class="workspace-description">

          {{ isOwner ? 'Your workspace' : 'Shared workspace' }}

        </span>

        <template v-else>
          <span class="workspace-meta">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
              <circle cx="12" cy="7" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
            </svg>
            <span class="meta-value"><strong>Owner:</strong> {{ ownerName || '—' }}</span>
          </span>
          <span class="workspace-meta">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
            <span>Created {{ formattedDate }}</span>
          </span>
        </template>

      </span>

      <!-- Open Arrow -->

      <svg
        v-if="mode === 'compact'"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="workspace-arrow"
        aria-hidden="true"
      >

        <path d="m9 6 6 6-6 6" />

      </svg>

    </span>

    <!-- Workspace Role -->

    <span class="workspace-footer">

      <span
        class="workspace-role"
        :class="isOwner ? 'role-owner' : 'role-member'"
      >

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >

          <!-- Owner Icon -->

          <g v-if="isOwner">

            <path d="m2 8 5 4 5-8 5 8 5-4-3 11H5L2 8Z" />

            <path d="M5 22h14" />

          </g>

          <!-- Member Icon -->

          <g v-else>

            <circle cx="9" cy="7" r="3" />

            <path d="M3 21v-3a6 6 0 0 1 12 0v3" />

            <path d="M16 4a3 3 0 0 1 0 6" />

            <path d="M21 21v-3a6 6 0 0 0-4-5.65" />

          </g>

        </svg>

        <span>

          {{ isOwner ? 'Owner' : 'Member' }}

        </span>

      </span>

      <span v-if="mode === 'detailed'" class="details-link">
        View Details
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 12h16M14 6l6 6-6 6" />
        </svg>
      </span>

    </span>

  </button>

</template>

<style scoped>

/* ========================================
   Workspace Card
======================================== */

.workspace-card {
  position: relative;
  isolation: isolate;

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  width: 100%;
  min-width: 0;
  min-height: 106px;

  padding: 12px;

  overflow: hidden;

  border: 1px solid rgb(255 255 255 / 95%);
  border-radius: 13px;

  background:
    radial-gradient(
      ellipse at 0% 0%,
      rgb(255 255 255 / 95%),
      transparent 65%
    ),
    linear-gradient(
      145deg,
      rgb(255 255 255 / 85%),
      rgb(238 240 255 / 65%)
    );

  text-align: left;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 95%),
    0 4px 14px rgb(79 70 229 / 7%),
    0 2px 4px rgb(79 70 229 / 4%);

  transition:
    transform 250ms ease,
    border-color 250ms ease,
    box-shadow 250ms ease;
}

.workspace-card:hover {
  transform: translateY(-3px);

  border-color: var(--workspace-border);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 95%),
    0 8px 20px var(--workspace-glow);
}

.workspace-card:active {
  transform: translateY(0);
}

.workspace-card:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}


/* ========================================
   Color Variants
======================================== */

.workspace-card--violet {
  --workspace-color: #6d28d9;
  --workspace-light: #f3e8ff;
  --workspace-medium: #ddd6fe;
  --workspace-strong: #a78bfa;

  --workspace-glow: rgb(139 92 246 / 25%);
  --workspace-border: rgb(167 139 250 / 55%);
}

.workspace-card--blue {
  --workspace-color: #2563eb;
  --workspace-light: #eff6ff;
  --workspace-medium: #bfdbfe;
  --workspace-strong: #93c5fd;

  --workspace-glow: rgb(59 130 246 / 25%);
  --workspace-border: rgb(96 165 250 / 55%);
}

.workspace-card--purple {
  --workspace-color: #9333ea;
  --workspace-light: #faf5ff;
  --workspace-medium: #e9d5ff;
  --workspace-strong: #c084fc;

  --workspace-glow: rgb(168 85 247 / 25%);
  --workspace-border: rgb(192 132 252 / 55%);
}

.workspace-card--pink {
  --workspace-color: #be185d;
  --workspace-light: #fdf2f8;
  --workspace-medium: #fbcfe8;
  --workspace-strong: #f9a8d4;

  --workspace-glow: rgb(236 72 153 / 20%);
  --workspace-border: rgb(244 114 182 / 50%);
}


/* ========================================
   Ambient Lighting
======================================== */

.workspace-glow {
  position: absolute;
  z-index: -1;

  top: -60px;
  left: -60px;

  width: 180px;
  height: 180px;

  border-radius: 50%;

  background: radial-gradient(
    circle,
    var(--workspace-glow),
    transparent 70%
  );

  pointer-events: none;
}


/* ========================================
   Workspace Content
======================================== */

.workspace-content {
  display: flex;
  align-items: center;

  gap: 10px;

  min-width: 0;
}


/* ========================================
   Glass Icon Wrapper
======================================== */

.workspace-icon-wrapper {
  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  flex-shrink: 0;

  border: 1px solid rgb(255 255 255 / 90%);
  border-radius: 13px;

  background: linear-gradient(
    145deg,
    #ffffff,
    var(--workspace-light) 45%,
    var(--workspace-medium)
  );

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 90%),
    0 4px 10px var(--workspace-glow);

  transition: transform 250ms ease;
}


/* ========================================
   Inner Glass Icon
======================================== */

.workspace-icon {
  position: relative;

  display: grid;
  place-items: center;

  width: 34px;
  height: 34px;

  overflow: hidden;

  border: 1px solid rgb(255 255 255 / 85%);
  border-radius: 10px;

  background:
    radial-gradient(
      circle at 25% 10%,
      #ffffff,
      transparent 55%
    ),
    linear-gradient(
      145deg,
      var(--workspace-light),
      var(--workspace-medium) 50%,
      var(--workspace-strong)
    );

  color: var(--workspace-color);

  font-size: 19px;
  font-weight: 750;

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 85%),
    inset 0 -3px 6px var(--workspace-glow),
    0 3px 8px var(--workspace-glow);
}

.workspace-card:hover .workspace-icon-wrapper {
  transform: translateY(-2px) scale(1.05);
}


/* ========================================
   Workspace Information
======================================== */

.workspace-information {
  flex: 1;

  min-width: 0;
}

.workspace-name {
  margin: 0;

  overflow: hidden;

  color: #172554;

  font-size: 12px;
  font-weight: 700;

  line-height: 1.5;

  white-space: nowrap;
  text-overflow: ellipsis;
}

.workspace-description {
  margin: 3px 0 0;

  overflow: hidden;

  color: #64748b;

  font-size: 10px;
  font-weight: 500;

  white-space: nowrap;
  text-overflow: ellipsis;
}


/* ========================================
   Workspace Arrow
======================================== */

.workspace-arrow {
  width: 15px;
  height: 15px;

  flex-shrink: 0;

  color: #64748b;

  transition:
    transform 250ms ease,
    color 250ms ease;
}

.workspace-card:hover .workspace-arrow {
  transform: translateX(2px);

  color: var(--workspace-color);
}


/* ========================================
   Workspace Footer
======================================== */

.workspace-footer {
  display: flex;
  align-items: center;

  margin-top: 10px;
}


/* ========================================
   Role Badge
======================================== */

.workspace-role {
  display: inline-flex;
  align-items: center;

  gap: 5px;

  min-height: 22px;

  padding: 3px 10px;

  border: 1px solid rgb(255 255 255 / 80%);
  border-radius: 999px;

  font-size: 10px;
  font-weight: 700;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 65%);
}

.workspace-role svg {
  width: 12px;
  height: 12px;
}

.role-owner {
  background: #ede9fe;

  color: #6d28d9;
}

.role-member {
  background: #dbeafe;

  color: #2563eb;
}


/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .workspace-card {
  border-color: rgb(129 140 248 / 20%);

  background: linear-gradient(
    145deg,
    #202a48,
    #151d35
  );

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 5%),
    0 4px 14px rgb(0 0 0 / 15%);
}

:global([data-theme='dark']) .workspace-card:hover {
  border-color: var(--workspace-border);
}

:global([data-theme='dark']) .workspace-name {
  color: #e0e7ff;
}

:global([data-theme='dark']) .workspace-description {
  color: #94a3b8;
}

:global([data-theme='dark']) .workspace-arrow {
  color: #a5b4fc;
}

:global([data-theme='dark']) .workspace-icon-wrapper {
  background: rgb(129 140 248 / 15%);

  border-color: rgb(165 180 252 / 20%);
}

:global([data-theme='dark']) .workspace-role {
  border-color: transparent;

  box-shadow: none;
}

:global([data-theme='dark']) .role-owner {
  background: rgb(139 92 246 / 18%);

  color: #c4b5fd;
}

:global([data-theme='dark']) .role-member {
  background: rgb(59 130 246 / 18%);

  color: #93c5fd;
}


/* ========================================
   Compact Desktop
======================================== */

@media (min-width: 1024px) and (max-height: 900px) {

  .workspace-card {
    min-height: 96px;

    padding: 10px;
  }

  .workspace-icon-wrapper {
    width: 40px;
    height: 40px;
  }

  .workspace-icon {
    width: 32px;
    height: 32px;
  }

  .workspace-footer {
    margin-top: 8px;
  }

}


/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .workspace-card,
  .workspace-icon-wrapper,
  .workspace-arrow {
    transition: none;
  }

  .workspace-card:hover,
  .workspace-card:hover .workspace-icon-wrapper,
  .workspace-card:hover .workspace-arrow {
    transform: none;
  }

}

/* Preserve block layout after replacing non-phrasing button children. */
.workspace-name,
.workspace-description {
  display: block;
}

/* Detailed mode: overrides only, including compact desktop breakpoints. */
.workspace-card--detailed {
  min-height: 164px;
  padding: 17px;
  border-radius: 16px;
}

.workspace-card--detailed .workspace-content {
  align-items: flex-start;
  gap: 14px;
}

.workspace-card--detailed .workspace-icon-wrapper {
  width: 62px;
  height: 62px;
  border-radius: 15px;
}

.workspace-card--detailed .workspace-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  font-size: 28px;
}

.workspace-card--detailed .workspace-name {
  font-size: 15px;
}

.workspace-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 7px;
  color: var(--color-muted);
  font-size: 11px;
}

.workspace-meta svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.meta-value {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.workspace-meta strong {
  font-weight: 600;
}

.workspace-card--detailed .workspace-footer {
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 17px;
  padding-top: 12px;
  border-top: 1px solid rgb(148 163 184 / 18%);
}

.workspace-card--detailed .workspace-role {
  min-height: 26px;
  padding: 4px 11px;
  font-size: 11px;
}

.details-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--color-primary);
  font-size: 11px;
  font-weight: 650;
  white-space: nowrap;
}

.details-link svg {
  width: 16px;
  height: 16px;
  transition: transform 250ms ease;
}

.workspace-card:hover .details-link svg {
  transform: translateX(3px);
}

:global([data-theme='dark']) .details-link {
  color: #a5b4fc;
}

@media (prefers-reduced-motion: reduce) {
  .details-link svg {
    transition: none;
  }
  .workspace-card:hover .details-link svg {
    transform: none;
  }
}

</style>