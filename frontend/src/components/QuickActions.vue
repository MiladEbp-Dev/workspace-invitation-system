<script setup lang="ts">

const emit = defineEmits<{
  createWorkspace: []
  acceptInvitation: []
}>()

</script>

<template>

  <section class="quick-actions">

    <!-- Ambient Lighting -->

    <div
      class="section-glow"
      aria-hidden="true"
    ></div>

    <!-- Section Header -->

    <div class="section-header">

      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="section-icon"
        aria-hidden="true"
      >

        <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />

      </svg>

      <h2 class="section-title">

        Quick Actions

      </h2>

    </div>

    <!-- Actions Grid -->

    <div class="actions-grid">

      <!-- Create Workspace -->

      <button
        type="button"
        class="action-card action-card--create"
        @click="emit('createWorkspace')"
      >

        <div class="action-icon-wrapper">

          <div class="action-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >

              <path d="M12 5v14M5 12h14" />

            </svg>

          </div>

        </div>

        <div class="action-information">

          <span class="action-title">

            Create New Workspace

          </span>

          <span class="action-description">

            Start a new workspace for your projects

          </span>

        </div>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="action-arrow"
          aria-hidden="true"
        >

          <path d="m9 6 6 6-6 6" />

        </svg>

      </button>

      <!-- Accept Invitation -->

      <button
        type="button"
        class="action-card action-card--invitation"
        @click="emit('acceptInvitation')"
      >

        <div class="action-icon-wrapper">

          <div class="action-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >

              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
              />

              <path d="m3 7 9 6 9-6" />

            </svg>

          </div>

        </div>

        <div class="action-information">

          <span class="action-title">

            Accept Invitation

          </span>

          <span class="action-description">

            Join a workspace shared with you

          </span>

        </div>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="action-arrow"
          aria-hidden="true"
        >

          <path d="m9 6 6 6-6 6" />

        </svg>

      </button>

    </div>

  </section>

</template>

<style scoped>

/* ========================================
   Quick Actions Container
======================================== */

.quick-actions {
  position: relative;
  isolation: isolate;

  min-width: 0;

  padding: 12px 16px;

  overflow: hidden;

  border: 1px solid rgb(255 255 255 / 95%);
  border-radius: 16px;

  background:
    radial-gradient(
      ellipse at 0% 0%,
      rgb(255 255 255 / 95%),
      transparent 70%
    ),
    linear-gradient(
      135deg,
      rgb(250 251 255 / 85%),
      rgb(238 240 255 / 65%)
    );

  backdrop-filter: blur(20px);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 95%),
    0 6px 20px rgb(79 70 229 / 8%),
    0 2px 5px rgb(79 70 229 / 4%);
}

/* ========================================
   Ambient Lighting
======================================== */

.section-glow {
  position: absolute;
  z-index: -1;

  right: -80px;
  bottom: -130px;

  width: 400px;
  height: 280px;

  border-radius: 50%;

  background: radial-gradient(
    ellipse,
    rgb(129 140 248 / 20%),
    transparent 72%
  );

  filter: blur(30px);

  pointer-events: none;
}

/* ========================================
   Section Header
======================================== */

.section-header {
  display: flex;
  align-items: center;

  gap: 8px;

  margin-bottom: 10px;
}

.section-icon {
  width: 22px;
  height: 22px;

  flex-shrink: 0;

  color: #4f46e5;

  filter:
    drop-shadow(0 2px 5px rgb(99 102 241 / 25%));
}

.section-title {
  margin: 0;

  color: #172554;

  font-size: 15px;
  font-weight: 700;

  letter-spacing: -.025em;
}

/* ========================================
   Actions Grid
======================================== */

.actions-grid {
  display: grid;

  grid-template-columns:
    repeat(2, minmax(0, 1fr));

  gap: 14px;
}

/* ========================================
   Action Card
======================================== */

.action-card {
  position: relative;
  isolation: isolate;

  display: flex;
  align-items: center;

  gap: 12px;

  width: 100%;
  min-width: 0;
  min-height: 64px;

  padding: 8px 14px;

  overflow: hidden;

  border: 1px solid rgb(165 180 252 / 22%);
  border-radius: 12px;

  background: linear-gradient(
    135deg,
    rgb(255 255 255 / 80%),
    rgb(238 242 255 / 45%)
  );

  text-align: left;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 95%),
    0 4px 12px rgb(79 70 229 / 5%);

  transition:
    transform 250ms ease,
    background 250ms ease,
    border-color 250ms ease,
    box-shadow 250ms ease;
}

.action-card::before {
  content: '';

  position: absolute;
  z-index: -1;

  top: -80px;
  left: -65px;

  width: 200px;
  height: 200px;

  border-radius: 50%;

  background: radial-gradient(
    circle,
    var(--action-glow),
    transparent 72%
  );

  opacity: .65;

  pointer-events: none;

  transition: opacity 250ms ease;
}

.action-card:hover {
  transform: translateY(-2px);

  border-color: var(--action-border);

  background: rgb(255 255 255 / 85%);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 95%),
    0 6px 16px var(--action-glow);
}

.action-card:hover::before {
  opacity: 1;
}

.action-card:active {
  transform: translateY(0);
}

.action-card:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* ========================================
   Color Variants
======================================== */

.action-card--create {
  --action-color: #4f46e5;

  --action-light: #e0e7ff;
  --action-medium: #a5b4fc;
  --action-strong: #6366f1;

  --action-glow: rgb(99 102 241 / 20%);
  --action-border: rgb(129 140 248 / 55%);
}

.action-card--invitation {
  --action-color: #7c3aed;

  --action-light: #f3e8ff;
  --action-medium: #ddd6fe;
  --action-strong: #c4b5fd;

  --action-glow: rgb(139 92 246 / 20%);
  --action-border: rgb(167 139 250 / 55%);
}

/* ========================================
   Outer Glass Icon
======================================== */

.action-icon-wrapper {
  position: relative;

  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  flex-shrink: 0;

  border: 1px solid rgb(255 255 255 / 95%);
  border-radius: 13px;

  background: linear-gradient(
    145deg,
    #ffffff,
    var(--action-light) 45%,
    var(--action-medium)
  );

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 95%),
    0 4px 12px var(--action-glow);

  transition: transform 250ms ease;
}

/* ========================================
   Inner Glass Icon
======================================== */

.action-icon {
  position: relative;

  display: grid;
  place-items: center;

  width: 32px;
  height: 32px;

  overflow: hidden;

  border: 1px solid rgb(255 255 255 / 80%);
  border-radius: 10px;

  background: linear-gradient(
    145deg,
    var(--action-light),
    var(--action-medium) 50%,
    var(--action-strong)
  );

  color: var(--action-color);

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 85%),
    inset 0 -3px 8px var(--action-glow),
    0 3px 8px var(--action-glow);
}

.action-icon::before {
  content: '';

  position: absolute;

  top: 0;
  left: 10%;

  width: 80%;
  height: 45%;

  border-radius: 50%;

  background: linear-gradient(
    180deg,
    rgb(255 255 255 / 50%),
    transparent
  );

  pointer-events: none;
}

.action-icon svg {
  position: relative;
  z-index: 1;

  width: 20px;
  height: 20px;
}

/* ========================================
   Create Workspace Icon
======================================== */

.action-card--create .action-icon {
  color: #ffffff;

  background:
    radial-gradient(
      circle at 20% 10%,
      #a5b4fc,
      transparent 55%
    ),
    linear-gradient(
      145deg,
      #818cf8,
      #6366f1 50%,
      #4f46e5
    );

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 50%),
    inset 0 -3px 6px rgb(49 46 129 / 20%),
    0 4px 10px rgb(99 102 241 / 40%);
}

.action-card--create .action-icon svg {
  filter:
    drop-shadow(0 0 4px rgb(255 255 255 / 50%));
}

.action-card:hover .action-icon-wrapper {
  transform: translateY(-1px) scale(1.04);
}

/* ========================================
   Action Information
======================================== */

.action-information {
  display: flex;
  flex-direction: column;

  flex: 1;
  min-width: 0;
}

.action-title {
  color: #1e2755;

  font-size: 12px;
  font-weight: 700;

  line-height: 1.5;
}

.action-description {
  margin-top: 2px;

  color: #64748b;

  font-size: 11px;
  font-weight: 400;

  line-height: 1.5;
}

/* ========================================
   Action Arrow
======================================== */

.action-arrow {
  width: 17px;
  height: 17px;

  flex-shrink: 0;

  color: #475569;

  transition:
    transform 250ms ease,
    color 250ms ease;
}

.action-card:hover .action-arrow {
  transform: translateX(3px);

  color: var(--action-color);
}

/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .quick-actions {
  border-color: rgb(129 140 248 / 20%);

  background: linear-gradient(
    135deg,
    #202a48,
    #151d35
  );

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 6%),
    0 6px 20px rgb(0 0 0 / 20%);
}

:global([data-theme='dark']) .section-title {
  color: #e0e7ff;
}

:global([data-theme='dark']) .section-icon {
  color: #a5b4fc;
}

:global([data-theme='dark']) .action-card {
  border-color: rgb(129 140 248 / 18%);

  background: rgb(129 140 248 / 6%);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 5%),
    0 4px 12px rgb(0 0 0 / 12%);
}

:global([data-theme='dark']) .action-card:hover {
  background: rgb(129 140 248 / 12%);

  border-color: var(--action-border);
}

:global([data-theme='dark']) .action-title {
  color: #e0e7ff;
}

:global([data-theme='dark']) .action-description {
  color: #94a3b8;
}

:global([data-theme='dark']) .action-arrow {
  color: #a5b4fc;
}

:global([data-theme='dark']) .action-icon-wrapper {
  border-color: rgb(165 180 252 / 25%);

  background: rgb(129 140 248 / 15%);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 10%),
    0 4px 12px var(--action-glow);
}

/* ========================================
   Compact Desktop
======================================== */

@media (min-width: 1024px) and (max-height: 900px) {

  .quick-actions {
    padding: 10px 14px;
  }

  .section-header {
    margin-bottom: 8px;
  }

  .action-card {
    min-height: 60px;
  }

}

/* ========================================
   Responsive
======================================== */

@media (max-width: 1100px) {

  .action-card {
    gap: 10px;

    padding: 8px 10px;
  }

}

@media (max-width: 760px) {

  .actions-grid {
    grid-template-columns: 1fr;

    gap: 10px;
  }

}

@media (max-width: 640px) {

  .quick-actions {
    padding: 12px;
  }

  .action-card {
    min-height: 64px;
  }

}

/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .action-card,
  .action-card::before,
  .action-icon-wrapper,
  .action-arrow {
    transition: none;
  }

  .action-card:hover,
  .action-card:hover .action-icon-wrapper,
  .action-card:hover .action-arrow {
    transform: none;
  }

}

</style>