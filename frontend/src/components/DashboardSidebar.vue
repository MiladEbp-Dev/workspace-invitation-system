<script setup lang="ts">

import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isInvitationActive = computed(() =>
  route.path === '/invitations' || route.path.startsWith('/invitations/'),
)
const isInvitationOpen = ref(false)

watch(() => route.path, () => {
  isInvitationOpen.value = isInvitationActive.value
}, { immediate: true })

const invitationItems = [
  { title: 'Management', path: '/invitations/management', icon: 'management' },
  { title: 'Received Invitations', path: '/invitations/received', icon: 'inbox' },
]


const menuItems = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: 'dashboard',
  },
  {
    title: 'Workspaces',
    path: '/workspaces',
    icon: 'workspaces',
  },
]

const emit = defineEmits<{
  logout: []
}>()


defineProps<{
  isLoggingOut?: boolean
}>()

</script>

<template>

  <aside class="dashboard-sidebar">

    <!-- Background Grid -->

    <div
      class="sidebar-grid"
      aria-hidden="true"
    ></div>

    <!-- Ambient Lighting -->

    <div
      class="sidebar-glow-top"
      aria-hidden="true"
    ></div>

    <div
      class="sidebar-glow-bottom"
      aria-hidden="true"
    ></div>

    <!-- Decorative 3D Waves -->

    <div class="sidebar-artwork" aria-hidden="true">

      <svg
        viewBox="0 0 320 540"
        preserveAspectRatio="xMidYMax slice"
        class="sidebar-waves"
      >

        <defs>

          <!-- Main Wave Gradient -->

          <linearGradient
            id="sidebar-wave-gradient"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >

            <stop
              offset="0%"
              stop-color="#4338ca"
              stop-opacity="0"
            />

            <stop
              offset="35%"
              stop-color="#6366f1"
              stop-opacity=".35"
            />

            <stop
              offset="70%"
              stop-color="#8b5cf6"
              stop-opacity=".65"
            />

            <stop
              offset="100%"
              stop-color="#a78bfa"
              stop-opacity=".05"
            />

          </linearGradient>

          <!-- Wave Edge Lighting -->

          <linearGradient
            id="sidebar-wave-edge"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >

            <stop
              offset="0%"
              stop-color="#6366f1"
              stop-opacity="0"
            />

            <stop
              offset="35%"
              stop-color="#818cf8"
              stop-opacity=".9"
            />

            <stop
              offset="70%"
              stop-color="#c084fc"
              stop-opacity="1"
            />

            <stop
              offset="100%"
              stop-color="#a78bfa"
              stop-opacity=".1"
            />

          </linearGradient>

          <!-- Glow Filter -->

          <filter
            id="sidebar-wave-glow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >

            <feGaussianBlur stdDeviation="7" />

          </filter>

        </defs>

        <!-- Main Ribbon -->

        <path
          d="
            M -80 350
            C 15 270, 80 285, 150 210
            S 270 90, 390 55
            L 390 120
            C 280 140, 235 190, 170 245
            S 30 310, -80 430
            Z
          "
          fill="url(#sidebar-wave-gradient)"
        />

        <!-- Main Ribbon Glow -->

        <path
          d="
            M -80 350
            C 15 270, 80 285, 150 210
            S 270 90, 390 55
          "
          fill="none"
          stroke="url(#sidebar-wave-edge)"
          stroke-width="12"
          filter="url(#sidebar-wave-glow)"
        />

        <!-- Main Ribbon Edge -->

        <path
          d="
            M -80 350
            C 15 270, 80 285, 150 210
            S 270 90, 390 55
          "
          fill="none"
          stroke="url(#sidebar-wave-edge)"
          stroke-width="1.6"
        />

        <!-- Secondary Ribbon -->

        <path
          d="
            M -90 495
            C 40 430, 115 465, 210 380
            S 330 300, 400 290
            L 400 345
            C 300 360, 265 420, 170 455
            S 20 510, -90 560
            Z
          "
          fill="url(#sidebar-wave-gradient)"
          opacity=".45"
        />

        <!-- Secondary Ribbon Edge -->

        <path
          d="
            M -90 495
            C 40 430, 115 465, 210 380
            S 330 300, 400 290
          "
          fill="none"
          stroke="url(#sidebar-wave-edge)"
          stroke-width="1.2"
          opacity=".65"
        />

      </svg>

    </div>

    <!-- Floating 3D Orb -->

    <div
      class="sidebar-orb"
      aria-hidden="true"
    >

      <div class="orb-reflection"></div>

    </div>

    <!-- Glass Panel -->

    <div class="sidebar-panel">

      <!-- Brand -->

      <div class="sidebar-brand">

        <div class="brand-icon">

          <span>W</span>

        </div>

        <span class="brand-title">

          Workspace<span class="brand-dot">.</span>

        </span>

      </div>

      <!-- Navigation -->

      <nav class="sidebar-navigation">

        <div class="navigation-items">

          <RouterLink
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="sidebar-link"
            active-class="sidebar-link-active"
          >

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="navigation-icon"
              aria-hidden="true"
            >

              <!-- Dashboard Icon -->

              <g v-if="item.icon === 'dashboard'">

                <rect
                  x="3"
                  y="3"
                  width="7"
                  height="7"
                  rx="1.5"
                />

                <rect
                  x="14"
                  y="3"
                  width="7"
                  height="7"
                  rx="1.5"
                />

                <rect
                  x="3"
                  y="14"
                  width="7"
                  height="7"
                  rx="1.5"
                />

                <rect
                  x="14"
                  y="14"
                  width="7"
                  height="7"
                  rx="1.5"
                />

              </g>

              <!-- Workspaces Icon -->

              <g v-else-if="item.icon === 'workspaces'">

                <path d="m12 3 9 5-9 5-9-5 9-5Z" />

                <path d="m3 12 9 5 9-5" />

                <path d="m3 16 9 5 9-5" />

              </g>

            </svg>

            <span>{{ item.title }}</span>

          </RouterLink>

          <!-- Invitation Group -->
          <div class="invitation-group">
            <button
              type="button"
              class="sidebar-link invitation-toggle"
              :class="{ 'sidebar-link-active': isInvitationActive }"
              :aria-expanded="isInvitationOpen"
              aria-controls="invitation-submenu"
              @click="isInvitationOpen = !isInvitationOpen"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"
                class="navigation-icon" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>Invitation</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
                class="invitation-chevron" :class="{ 'chevron-open': isInvitationOpen }"
                aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <Transition name="invitation-submenu">
              <div v-show="isInvitationOpen" id="invitation-submenu" class="invitation-submenu">
                <RouterLink
                  v-for="item in invitationItems"
                  :key="item.path"
                  :to="item.path"
                  class="submenu-link"
                  exact-active-class="submenu-link-active"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"
                    class="submenu-icon" aria-hidden="true">
                    <g v-if="item.icon === 'management'">
                      <rect x="4" y="4" width="16" height="16" rx="2" />
                      <path d="M8 9h8M8 13h8M8 17h4" />
                    </g>
                    <g v-else-if="item.icon === 'inbox'">
                      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
                      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z" />
                    </g>
                  </svg>
                  <span>{{ item.title }}</span>
                </RouterLink>
              </div>
            </Transition>
          </div>

        </div>

        <div class="sidebar-divider"></div>

      </nav>

      <!-- Footer -->

      <div class="sidebar-footer">

        <button
          type="button"
          class="logout-button"
          :disabled="isLoggingOut"
          @click="emit('logout')"
        >

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="navigation-icon"
            aria-hidden="true"
          >

            <path d="M10 17l5-5-5-5" />

            <path d="M15 12H3" />

            <path
              d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
            />

          </svg>

          <span>
            {{ isLoggingOut ? 'Signing out...' : 'Sign out' }}
          </span>

        </button>

      </div>

    </div>

  </aside>

</template>


<style scoped>
/* ========================================
   Sidebar Container
======================================== */
.dashboard-sidebar {
  position: relative;
  isolation: isolate;

  width: 290px;
  height: 100dvh;

  flex-shrink: 0;

  padding: 20px;
  overflow: hidden;

  background:
    radial-gradient(
      ellipse at 100% 0%,
      rgb(49 73 160 / 45%),
      transparent 45%
    ),
    radial-gradient(
      ellipse at 0% 80%,
      rgb(67 56 202 / 35%),
      transparent 55%
    ),
    linear-gradient(
      155deg,
      #111c4e 0%,
      #101b46 30%,
      #101a40 60%,
      #19235d 100%
    );

  border-right: 1px solid rgb(129 140 248 / 20%);

  box-shadow:
    8px 0 40px rgb(30 41 99 / 12%);
}


/* ========================================
   Background Grid
======================================== */

.sidebar-grid {
  display: none;
}


/* ========================================
   Ambient Lighting
======================================== */

.sidebar-glow-top {
  position: absolute;

  top: -100px;
  right: -110px;

  width: 280px;
  height: 280px;

  z-index: -1;

  border-radius: 50%;

  background: radial-gradient(
    circle,
    rgb(99 102 241 / 45%),
    transparent 70%
  );

  filter: blur(35px);

  pointer-events: none;
}

.sidebar-glow-bottom {
  position: absolute;

  bottom: -110px;
  left: -100px;

  width: 350px;
  height: 350px;

  z-index: -1;

  border-radius: 50%;

  background: radial-gradient(
    circle,
    rgb(109 40 217 / 55%),
    rgb(79 70 229 / 20%) 45%,
    transparent 75%
  );

  filter: blur(30px);

  pointer-events: none;
}


/* ========================================
   Decorative 3D Waves
======================================== */

.sidebar-artwork {
  position: absolute;

  left: 0;
  right: 0;
  bottom: 0;

  height: 58%;

  z-index: 1;

  pointer-events: none;
}

.sidebar-waves {
  display: block;

  width: 100%;
  height: 100%;

  overflow: visible;
}


/* ========================================
   Floating Glass Orb
======================================== */

.sidebar-orb {
  overflow: hidden;
  backface-visibility: hidden;
  position: absolute;
  right: 25px;
  bottom: 21%;
  z-index: 2;
  width: 76px;
  height: 76px;
  border-radius: 50%;
    background: radial-gradient(
    circle at 30% 25%,
    #e0e7ff 0%,
    #a5b4fc 8%,
    #6366b5 22%,
    #29367d 45%,
    #171d50 65%,
    #4338ca 85%,
    #a78bfa 100%
    );
  border: 1px solid rgb(196 181 253 / 65%);
  box-shadow:
    inset 3px 4px 12px rgb(165 180 252 / 40%),
    inset -4px -6px 15px rgb(139 92 246 / 65%),
    0 0 15px rgb(139 92 246 / 55%),
    0 0 40px rgb(99 102 241 / 35%),
    0 15px 35px rgb(5 8 35 / 50%);
  animation: orb-float 5s ease-in-out infinite;
  will-change: transform;
  pointer-events: none;
}

.orb-reflection {
  position: absolute;
  top: 9px;
  left: 10px;
  width: 32px;
  height: 16px;
  border-radius: 50%;
  background: linear-gradient(180deg, rgb(255 255 255 / 75%), transparent);
  transform: rotate(-35deg);
  filter: blur(2px);
}


/* ========================================
   Glass Panel
======================================== */

.sidebar-panel {
  position: relative;

  z-index: 3;

  display: flex;
  flex-direction: column;

  height: 100%;
  min-height: 0;

  padding: 16px;

  border: 1px solid rgb(129 140 248 / 28%);
  border-radius: 24px;

  background: linear-gradient(
    155deg,
    rgb(99 102 241 / 8%),
    rgb(15 23 60 / 12%) 40%,
    rgb(99 102 241 / 3%) 100%
  );

  box-shadow:
    inset 0 1px 0 rgb(199 210 254 / 12%),
    inset 0 0 25px rgb(99 102 241 / 5%),
    0 0 20px rgb(99 102 241 / 8%),
    0 10px 35px rgb(3 7 30 / 15%);

  overflow-y: auto;
}


/* ========================================
   Brand
======================================== */

.sidebar-brand {
  display: flex;
  align-items: center;

  gap: 12px;

  padding: 8px 6px;

  margin-bottom: 32px;

  flex-shrink: 0;
}

.brand-icon {
  position: relative;

  display: grid;
  place-items: center;

  width: 50px;
  height: 50px;

  flex-shrink: 0;

  overflow: hidden;

  border-radius: 15px;

  border: 1px solid rgb(216 180 254 / 65%);

  background:
    radial-gradient(
      ellipse at 20% 10%,
      rgb(255 255 255 / 55%),
      transparent 45%
    ),
    linear-gradient(
      145deg,
      #a78bfa 0%,
      #8b5cf6 25%,
      #6366f1 60%,
      #4338ca 100%
    );

  box-shadow:
    inset 1px 2px 3px rgb(255 255 255 / 40%),
    inset -2px -4px 8px rgb(49 46 129 / 45%),
    0 5px 12px rgb(49 46 129 / 45%),
    0 0 18px rgb(139 92 246 / 35%);
}

.brand-icon::before {
  content: '';

  position: absolute;

  top: -15px;
  left: -10px;

  width: 65px;
  height: 38px;

  border-radius: 50%;

  background: rgb(255 255 255 / 12%);

  transform: rotate(-30deg);
}

.brand-icon span {
  position: relative;

  color: #ffffff;

  font-size: 29px;
  font-weight: 800;

  line-height: 1;

  text-shadow:
    0 2px 3px rgb(49 46 129 / 50%),
    0 0 10px rgb(255 255 255 / 30%);
}

.brand-title {
  color: #ffffff;

  font-size: 20px;
  font-weight: 750;

  letter-spacing: -0.7px;

  white-space: nowrap;
}

.brand-dot {
  color: #c4b5fd;
}


/* ========================================
   Navigation
======================================== */

.sidebar-navigation {
  position: relative;

  flex: 1;
}

.navigation-items {
  display: flex;
  flex-direction: column;

  gap: 8px;
}

.sidebar-link {
  position: relative;

  display: flex;
  align-items: center;

  gap: 13px;

  min-height: 49px;

  padding: 12px 13px;

  border: 1px solid transparent;
  border-radius: 11px;

  color: #cbd5f5;

  font-size: 13px;
  font-weight: 500;

  text-decoration: none;

  transition:
    background 250ms ease,
    color 250ms ease,
    border-color 250ms ease,
    box-shadow 250ms ease,
    transform 250ms ease;
}

.navigation-icon {
  width: 21px;
  height: 21px;

  flex-shrink: 0;
}

.sidebar-link .navigation-icon {
  color: #a5b4fc;

  transition:
    color 250ms ease,
    filter 250ms ease;
}

.sidebar-link:hover {
  color: #ffffff;

  border-color: rgb(165 180 252 / 15%);

  background: rgb(99 102 241 / 10%);

  transform: translateX(2px);
}

.sidebar-link:hover .navigation-icon {
  color: #e0e7ff;
}


/* ========================================
   Active Navigation
======================================== */

.sidebar-link-active,
.sidebar-link-active:hover {
  color: #ffffff;

  border-color: rgb(196 181 253 / 70%);

  background:
    radial-gradient(
      ellipse at 0% 0%,
      rgb(216 180 254 / 35%),
      transparent 65%
    ),
    linear-gradient(
      110deg,
      #8b5cf6 0%,
      #6366f1 45%,
      #4f46e5 75%,
      #6366f1 100%
    );

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 35%),
    inset 0 -2px 5px rgb(49 46 129 / 20%),
    0 0 18px rgb(99 102 241 / 35%),
    0 6px 18px rgb(49 46 129 / 35%);

  transform: none;
}

.sidebar-link-active .navigation-icon,
.sidebar-link-active:hover .navigation-icon {
  color: #ffffff;

  filter: drop-shadow(
    0 0 5px rgb(255 255 255 / 40%)
  );
}

.sidebar-link-active::after {
  content: '';

  position: absolute;

  top: 0;
  left: 12%;
  right: 12%;

  height: 1px;

  background: linear-gradient(
    90deg,
    transparent,
    rgb(255 255 255 / 80%),
    transparent
  );
}


/* ========================================
   Divider
======================================== */

.sidebar-divider {
  height: 1px;

  margin: 23px 5px;

  background: linear-gradient(
    90deg,
    transparent,
    rgb(165 180 252 / 22%),
    transparent
  );
}


/* ========================================
   Sidebar Footer
======================================== */

.sidebar-footer {
  position: relative;

  flex-shrink: 0;

  padding-bottom: 25px;
}


/* ========================================
   Logout Button
======================================== */

.logout-button {
  display: flex;
  align-items: center;

  gap: 13px;

  width: 100%;
  min-height: 48px;

  padding: 12px 15px;

  border: 1px solid rgb(165 180 252 / 18%);
  border-radius: 11px;

  background: linear-gradient(
    135deg,
    rgb(129 140 248 / 13%),
    rgb(49 46 129 / 20%)
  );

  backdrop-filter: blur(8px);

  color: #f0abfc;

  font-size: 13px;
  font-weight: 500;

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 7%),
    0 6px 16px rgb(5 8 35 / 20%);

  transition:
    background 250ms ease,
    border-color 250ms ease,
    color 250ms ease,
    box-shadow 250ms ease;
}

.logout-button:hover {
  color: #fbcfe8;

  border-color: rgb(244 114 182 / 40%);

  background: rgb(244 114 182 / 12%);

  box-shadow:
    0 0 18px rgb(244 114 182 / 12%);
}


/* ========================================
   Keyboard Accessibility
======================================== */

.sidebar-link:focus-visible,
.logout-button:focus-visible {
  outline: 2px solid #c4b5fd;
  outline-offset: 3px;
}


/* ========================================
   Animation
======================================== */

@keyframes orb-float {

  0%, 100% {
    transform: translate3d(0, 0, 0);
  }

  25% {
    transform: translate3d(-8px, -22px, 0);
  }

  50% {
    transform: translate3d(-4px, -45px, 0);
  }

  75% {
    transform: translate3d(5px, -22px, 0);
  }

}


/* ========================================
   Responsive
======================================== */

@media (max-width: 1280px) {

  .dashboard-sidebar {
    width: 270px;
    padding: 16px;
  }

  .sidebar-panel {
    padding: 14px;
  }

}

@media (max-height: 650px) {

  .sidebar-brand {
    margin-bottom: 20px;
  }

  .sidebar-footer {
    padding-bottom: 8px;
  }

  .sidebar-orb {
    width: 48px;
    height: 48px;
  }

}

@media (prefers-reduced-motion: reduce) {

  .sidebar-orb {
    animation: none;
  }

  .sidebar-link,
  .navigation-icon,
  .logout-button {
    transition: none;
  }

}
/* Invitation submenu */
.invitation-toggle {
  width: 100%;
  text-align: left;
  background: transparent;
}
.invitation-chevron {
  width: 16px;
  height: 16px;
  margin-left: auto;
  flex-shrink: 0;
  transition: transform 220ms ease;
}
.chevron-open { transform: rotate(180deg); }
.invitation-submenu {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: 8px 0 2px 23px;
  padding-left: 10px;
  border-left: 1px solid rgb(165 180 252 / 28%);
}
.submenu-link {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 39px;
  padding: 8px 10px;
  border: 1px solid transparent;
  border-radius: 9px;
  color: #cbd5f5;
  font-size: 12px;
  text-decoration: none;
  transition: background 200ms ease, color 200ms ease, border-color 200ms ease;
}
.submenu-icon { width: 17px; height: 17px; flex-shrink: 0; color: #a5b4fc; }
.submenu-link:hover { background: rgb(99 102 241 / 12%); color: white; }
.submenu-link-active, .submenu-link-active:hover {
  background: rgb(139 92 246 / 22%);
  border-color: rgb(196 181 253 / 30%);
  color: #fff;
}
.submenu-link-active .submenu-icon { color: #ddd6fe; }
.submenu-link:focus-visible { outline: 2px solid #c4b5fd; outline-offset: 2px; }
.invitation-submenu-enter-active, .invitation-submenu-leave-active {
  transition: opacity 200ms ease, transform 200ms ease;
}
.invitation-submenu-enter-from, .invitation-submenu-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
@media (prefers-reduced-motion: reduce) {
  .invitation-chevron, .submenu-link,
  .invitation-submenu-enter-active, .invitation-submenu-leave-active { transition: none; }
}

.logout-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>