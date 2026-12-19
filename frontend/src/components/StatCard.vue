<script setup lang="ts">

import { computed, useId } from 'vue'

type StatIcon = 'layers' | 'crown' | 'users'

type StatVariant = 'violet' | 'blue' | 'purple'

const props = defineProps<{
  title: string
  value: number
  icon: StatIcon
  variant: StatVariant
  total: number
}>()

// Unique SVG Gradient ID

const gradientId = `stat-gradient-${useId()}`

// Workspace Percentage

const percentage = computed(() => {

  if (props.total <= 0) {
    return 0
  }

  return Math.min(
    100,
    Math.max(
      0,
      (props.value / props.total) * 100
    )
  )

})

// Decorative Wave Paths

const wavePaths: Record<StatVariant, string> = {

  violet: `
    M 0 65
    C 15 60, 25 40, 43 44
    S 62 55, 78 35
    S 99 27, 113 34
    S 138 39, 151 20
    S 177 5, 190 10
    S 207 18, 220 3
  `,

  blue: `
    M 0 68
    C 15 65, 26 43, 43 47
    S 63 58, 79 40
    S 101 27, 115 33
    S 137 40, 152 20
    S 177 12, 189 19
    S 208 22, 220 5
  `,

  purple: `
    M 0 70
    C 18 68, 28 45, 45 49
    S 65 58, 82 36
    S 104 30, 118 38
    S 139 39, 153 19
    S 175 12, 189 22
    S 209 17, 220 3
  `,

}

const wavePath = computed(() => {

  return wavePaths[props.variant]

})

const areaPath = computed(() => {

  return `${wavePath.value} L 220 80 L 0 80 Z`

})

</script>

<template>

  <article
    class="stat-card"
    :class="`stat-card--${variant}`"
  >

    <!-- Ambient Lighting -->

    <div
      class="stat-ambient-light"
      aria-hidden="true"
    ></div>

    <div
      class="stat-top-reflection"
      aria-hidden="true"
    ></div>

    <!-- Decorative Wave -->

    <div class="stat-wave" aria-hidden="true">

      <svg
        viewBox="0 0 220 80"
        preserveAspectRatio="none"
      >

        <defs>

          <linearGradient
            :id="gradientId"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >

            <stop
              offset="0%"
              stop-color="currentColor"
              stop-opacity=".48"
            />

            <stop
              offset="55%"
              stop-color="currentColor"
              stop-opacity=".18"
            />

            <stop
              offset="100%"
              stop-color="currentColor"
              stop-opacity="0"
            />

          </linearGradient>

        </defs>

        <path
          :d="areaPath"
          :fill="`url(#${gradientId})`"
        />

        <path
          :d="wavePath"
          fill="none"
          stroke="currentColor"
          stroke-width="5"
          stroke-linecap="round"
          opacity=".18"
          class="wave-glow"
        />

        <path
          :d="wavePath"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

      </svg>

    </div>

    <!-- Main Content -->

    <div class="stat-content">

      <!-- Glass Icon -->

      <div class="stat-icon-wrapper">

        <div class="icon-outer-glass">

          <div class="stat-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >

              <g v-if="icon === 'layers'">

                <path d="m12 3 9 5-9 5-9-5 9-5Z" />

                <path d="m3 12 9 5 9-5" />

                <path d="m3 16 9 5 9-5" />

              </g>

              <g v-else-if="icon === 'crown'">

                <path
                  d="m2 8 5 4 5-8 5 8 5-4-3 11H5L2 8Z"
                />

                <path d="M5 22h14" />

              </g>

              <g v-else-if="icon === 'users'">

                <circle cx="9" cy="7" r="3" />

                <path d="M3 21v-3a6 6 0 0 1 12 0v3" />

                <path d="M16 4a3 3 0 0 1 0 6" />

                <path d="M21 21v-3a6 6 0 0 0-4-5.65" />

              </g>

            </svg>

          </div>

        </div>

      </div>

      <!-- Information -->

      <div class="stat-information">

        <h2 class="stat-title">

          {{ title }}

        </h2>

        <p class="stat-value">

          {{ value }}

        </p>

      </div>

    </div>

    <!-- Footer -->

    <div class="stat-footer">

      <div
        class="stat-badge"
        :aria-label="`${Math.round(percentage)}% of all workspaces`"
        title="Share of all workspaces"
      >

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >

          <circle cx="12" cy="12" r="9" />

          <path d="M12 3v9h9" />

        </svg>

        <span>

          {{ Math.round(percentage) }}%

        </span>

      </div>

      <span class="stat-footer-label">

        of total

      </span>

    </div>

  </article>

</template>

<style scoped>

/* ========================================
   Card Container
======================================== */

.stat-card {
  position: relative;
  isolation: isolate;

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  min-width: 0;
  min-height: 118px;

  padding: 14px 16px;

  overflow: hidden;

  border: 1px solid rgb(255 255 255 / 95%);
  border-radius: 16px;

  background:
    radial-gradient(
      ellipse at 0% 0%,
      rgb(255 255 255 / 95%),
      transparent 65%
    ),
    linear-gradient(
      135deg,
      rgb(250 251 255 / 92%),
      rgb(238 240 255 / 75%)
    );

  backdrop-filter: blur(20px);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 100%),
    0 6px 20px rgb(79 70 229 / 8%),
    0 2px 5px rgb(79 70 229 / 5%);

  transition:
    transform 250ms ease,
    box-shadow 250ms ease,
    border-color 250ms ease;
}

.stat-card:hover {
  transform: translateY(-3px);

  border-color: rgb(196 181 253 / 65%);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 100%),
    0 10px 25px rgb(79 70 229 / 12%),
    0 0 15px var(--stat-glow);
}

/* ========================================
   Color Variants
======================================== */

.stat-card--violet {
  --stat-color: #6d28d9;
  --stat-wave-color: #8b5cf6;

  --stat-light: #f0e7ff;
  --stat-medium: #d8c5ff;
  --stat-strong: #a78bfa;

  --stat-glow: rgb(139 92 246 / 24%);

  --badge-color: #6d28d9;
  --badge-background: rgb(237 233 254 / 95%);
}

.stat-card--blue {
  --stat-color: #2563eb;
  --stat-wave-color: #60a5fa;

  --stat-light: #e4efff;
  --stat-medium: #bfdbfe;
  --stat-strong: #93c5fd;

  --stat-glow: rgb(59 130 246 / 22%);

  --badge-color: #2563eb;
  --badge-background: rgb(219 234 254 / 95%);
}

.stat-card--purple {
  --stat-color: #9333ea;
  --stat-wave-color: #d946ef;

  --stat-light: #f8e7ff;
  --stat-medium: #edccfa;
  --stat-strong: #d8b4fe;

  --stat-glow: rgb(192 132 252 / 24%);

  --badge-color: #9333ea;
  --badge-background: rgb(243 232 255 / 95%);
}

/* ========================================
   Ambient Lighting
======================================== */

.stat-ambient-light {
  position: absolute;
  z-index: -1;

  right: -30px;
  bottom: -90px;

  width: 240px;
  height: 180px;

  border-radius: 50%;

  background: radial-gradient(
    ellipse,
    var(--stat-glow),
    transparent 72%
  );

  filter: blur(22px);

  pointer-events: none;
}

.stat-top-reflection {
  position: absolute;
  z-index: -1;

  top: 0;
  left: 10%;

  width: 80%;
  height: 1px;

  background: linear-gradient(
    90deg,
    transparent,
    #ffffff,
    transparent
  );

  box-shadow:
    0 0 15px rgb(255 255 255 / 80%);

  pointer-events: none;
}

/* ========================================
   Main Content
======================================== */

.stat-content {
  position: relative;
  z-index: 3;

  display: flex;
  align-items: center;

  gap: 12px;

  min-width: 0;
}

/* ========================================
   Glass Icon
======================================== */

.stat-icon-wrapper {
  position: relative;

  width: 48px;
  height: 48px;

  flex-shrink: 0;
}

.icon-outer-glass {
  position: absolute;

  inset: 0;

  display: grid;
  place-items: center;

  border: 1px solid rgb(255 255 255 / 95%);
  border-radius: 15px;

  background: linear-gradient(
    145deg,
    rgb(255 255 255 / 85%),
    var(--stat-light)
  );

  box-shadow:
    inset 0 2px 4px rgb(255 255 255 / 90%),
    0 4px 12px var(--stat-glow);
}

.stat-icon {
  position: relative;

  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;

  overflow: hidden;

  border: 1px solid rgb(255 255 255 / 90%);
  border-radius: 11px;

  background:
    radial-gradient(
      circle at 25% 10%,
      #ffffff,
      transparent 55%
    ),
    linear-gradient(
      145deg,
      var(--stat-light),
      var(--stat-medium) 55%,
      var(--stat-strong)
    );

  color: var(--stat-color);

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 95%),
    inset 0 -3px 8px var(--stat-glow),
    0 3px 8px var(--stat-glow);
}

.stat-icon::before {
  content: '';

  position: absolute;

  top: 0;
  left: 10%;

  width: 80%;
  height: 45%;

  border-radius: 50%;

  background: linear-gradient(
    180deg,
    rgb(255 255 255 / 65%),
    transparent
  );

  pointer-events: none;
}

.stat-icon svg {
  position: relative;
  z-index: 1;

  width: 22px;
  height: 22px;

  filter:
    drop-shadow(0 2px 2px var(--stat-glow));
}

/* ========================================
   Information
======================================== */

.stat-information {
  min-width: 0;
}

.stat-title {
  margin: 0;

  color: #1e2755;

  font-size: 12px;
  font-weight: 700;

  line-height: 1.4;
}

.stat-value {
  margin: 3px 0 0;

  color: #111b43;

  font-size: 30px;
  font-weight: 750;

  line-height: 1.1;
  letter-spacing: -.045em;

  font-variant-numeric: tabular-nums;
}

/* ========================================
   Decorative Wave
======================================== */

.stat-wave {
  position: absolute;
  z-index: 1;

  right: 10px;
  bottom: 6px;

  width: 52%;
  height: 57px;

  color: var(--stat-wave-color);

  pointer-events: none;

  transition: transform 300ms ease;
}

.stat-wave svg {
  display: block;

  width: 100%;
  height: 100%;

  overflow: visible;
}

.wave-glow {
  filter: blur(3px);
}

.stat-card:hover .stat-wave {
  transform: translateY(-2px);
}

/* ========================================
   Footer
======================================== */

.stat-footer {
  position: relative;
  z-index: 3;

  display: flex;
  align-items: center;

  gap: 6px;

  align-self: flex-start;

  margin-top: 10px;
}

.stat-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 4px;

  min-height: 21px;

  padding: 3px 7px;

  border: 1px solid rgb(255 255 255 / 85%);
  border-radius: 999px;

  background: var(--badge-background);

  color: var(--badge-color);

  font-size: 10px;
  font-weight: 700;

  font-variant-numeric: tabular-nums;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 85%),
    0 2px 6px var(--stat-glow);
}

.stat-badge svg {
  width: 12px;
  height: 12px;
}

.stat-footer-label {
  color: #64748b;

  font-size: 10px;
  font-weight: 500;
}

/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .stat-card {
  border-color: rgb(129 140 248 / 22%);

  background:
    radial-gradient(
      ellipse at 100% 100%,
      var(--stat-glow),
      transparent 65%
    ),
    linear-gradient(
      145deg,
      #202a48,
      #151d35
    );

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 7%),
    0 6px 20px rgb(0 0 0 / 20%);
}

:global([data-theme='dark']) .stat-title {
  color: #c7d2fe;
}

:global([data-theme='dark']) .stat-value {
  color: #f8fafc;
}

:global([data-theme='dark']) .stat-footer-label {
  color: #94a3b8;
}

:global([data-theme='dark']) .icon-outer-glass {
  background: rgb(129 140 248 / 12%);

  border-color: rgb(165 180 252 / 20%);

  box-shadow:
    0 4px 12px var(--stat-glow);
}

:global([data-theme='dark']) .stat-icon {
  border-color: rgb(255 255 255 / 25%);
}

:global([data-theme='dark']) .stat-top-reflection {
  opacity: .15;
}

:global([data-theme='dark']) .stat-badge {
  border-color: transparent;
}

/* ========================================
   Compact Desktop
======================================== */

@media (min-width: 1024px) and (max-height: 900px) {

  .stat-card {
    min-height: 108px;

    padding: 12px 14px;
  }

  .stat-value {
    font-size: 28px;
  }

  .stat-wave {
    height: 52px;
  }

}

/* ========================================
   Responsive
======================================== */

@media (max-width: 640px) {

  .stat-card {
    min-height: 125px;
  }

  .stat-wave {
    width: 50%;
    height: 65px;
  }

}

/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .stat-card,
  .stat-wave {
    transition: none;
  }

  .stat-card:hover,
  .stat-card:hover .stat-wave {
    transform: none;
  }

}

</style>