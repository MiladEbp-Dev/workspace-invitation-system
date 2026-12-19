
<script setup lang="ts">

import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

import DashboardSidebar from '@/components/DashboardSidebar.vue'
import DashboardHeader from '@/components/DashboardHeader.vue'

const router = useRouter()
const authStore = useAuthStore()

watch(
  () => authStore.isAuthenticated,
  (isAuthenticated) => {
    if (!isAuthenticated) {
      router.replace({ name: 'login' })
    }
  }
)

// Mobile Sidebar State

const isSidebarOpen = ref<boolean>(false)

function toggleSidebar(): void {
  isSidebarOpen.value = !isSidebarOpen.value
}

function closeSidebar(): void {
  isSidebarOpen.value = false
}

// Logout

async function handleLogout(): Promise<void> {

  if (authStore.isLoading) return

  try {

    await authStore.logout()

  } catch (error) {

    console.error('Logout failed:', error)

  }

}

</script>

<template>

  <div class="dashboard-container">

    <!-- Ambient Background -->

    <div
      class="dashboard-glow-top"
      aria-hidden="true"
    ></div>

    <div
      class="dashboard-glow-bottom"
      aria-hidden="true"
    ></div>

    <div
      class="dashboard-glow-right"
      aria-hidden="true"
    ></div>

    <div
      class="dashboard-light"
      aria-hidden="true"
    ></div>

    <!-- Mobile Overlay -->

    <Transition name="overlay">

      <div
        v-if="isSidebarOpen"
        class="sidebar-overlay"
        aria-hidden="true"
        @click="closeSidebar"
      ></div>

    </Transition>

    <!-- Sidebar -->

    <div
      class="sidebar-container"
      :class="{ 'sidebar-open': isSidebarOpen }"
    >

      <DashboardSidebar
        :is-logging-out="authStore.isLoading"
        @logout="handleLogout"
      />

    </div>

    <!-- Main Section -->

    <div class="dashboard-main">

      <!-- Header -->

      <div class="header-container">

        <button
          type="button"
          class="mobile-menu-button"
          aria-label="Toggle navigation"
          :aria-expanded="isSidebarOpen"
          @click="toggleSidebar"
        >

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            class="size-6"
            aria-hidden="true"
          >

            <path d="M4 6h16M4 12h16M4 18h16" />

          </svg>

        </button>

        <DashboardHeader class="min-w-0 flex-1" />

      </div>

      <!-- Dynamic Page Content -->

      <main class="dashboard-content">

        <RouterView />

      </main>

    </div>

  </div>

</template>

<style scoped>

/* ========================================
   Dashboard Container
======================================== */

.dashboard-container {
  position: relative;
  isolation: isolate;

  display: flex;

  width: 100%;
  height: 100dvh;

  overflow: hidden;

  background:
    radial-gradient(
      ellipse at 15% 0%,
      #c7d2fe,
      transparent 45%
    ),
    radial-gradient(
      ellipse at 95% 70%,
      #dbeafe,
      transparent 50%
    ),
    linear-gradient(
      135deg,
      #e0e7ff 0%,
      #f5f6ff 45%,
      #e9eaff 100%
    );
}

/* ========================================
   Ambient Lighting
======================================== */

.dashboard-glow-top {
  position: absolute;
  z-index: -1;

  top: -220px;
  left: 12%;

  width: 750px;
  height: 600px;

  border-radius: 50%;

  background: radial-gradient(
    ellipse,
    rgb(129 140 248 / 30%),
    transparent 70%
  );

  filter: blur(65px);

  pointer-events: none;
}

.dashboard-glow-bottom {
  position: absolute;
  z-index: -1;

  bottom: -240px;
  left: 18%;

  width: 850px;
  height: 650px;

  border-radius: 50%;

  background: radial-gradient(
    ellipse,
    rgb(139 92 246 / 24%),
    transparent 72%
  );

  filter: blur(75px);

  pointer-events: none;
}

.dashboard-glow-right {
  position: absolute;
  z-index: -1;

  top: 15%;
  right: -250px;

  width: 700px;
  height: 750px;

  border-radius: 50%;

  background: radial-gradient(
    ellipse,
    rgb(96 165 250 / 20%),
    transparent 70%
  );

  filter: blur(70px);

  pointer-events: none;
}

.dashboard-light {
  position: absolute;
  z-index: -1;

  top: 15%;
  left: 40%;

  width: 55%;
  height: 65%;

  border-radius: 50%;

  background: radial-gradient(
    ellipse,
    rgb(255 255 255 / 95%),
    transparent 70%
  );

  filter: blur(60px);

  pointer-events: none;
}

/* ========================================
   Sidebar
======================================== */

.sidebar-container {
  position: relative;
  z-index: 40;

  flex-shrink: 0;
}

/* ========================================
   Main Layout
======================================== */

.dashboard-main {
  position: relative;

  display: flex;
  flex-direction: column;

  flex: 1;

  min-width: 0;
  min-height: 0;

  padding: 14px 20px;
  gap: 10px;

  overflow: hidden;
}

/* ========================================
   Header
======================================== */

.header-container {
  display: flex;
  align-items: center;

  gap: 12px;

  flex-shrink: 0;
}

/* ========================================
   RouterView Content
======================================== */

.dashboard-content {
  position: relative;

  flex: 1;

  min-height: 0;
  min-width: 0;

  overflow-y: auto;
  overflow-x: hidden;

  padding: 2px 4px 10px 2px;

  scrollbar-width: thin;
  scrollbar-color:
    rgb(99 102 241 / 25%)
    transparent;
}

/* ========================================
   Mobile Menu Button
======================================== */

.mobile-menu-button {
  display: none;

  align-items: center;
  justify-content: center;

  width: 42px;
  height: 42px;

  flex-shrink: 0;

  border: 1px solid rgb(99 102 241 / 15%);
  border-radius: 12px;

  background: rgb(255 255 255 / 65%);

  backdrop-filter: blur(12px);

  color: var(--color-primary);

  transition:
    background 250ms ease,
    transform 250ms ease;
}

.mobile-menu-button:hover {
  background: rgb(255 255 255 / 95%);
}

/* ========================================
   Mobile Overlay
======================================== */

.sidebar-overlay {
  position: fixed;
  z-index: 35;

  inset: 0;

  background: rgb(15 16 41 / 45%);

  backdrop-filter: blur(4px);
}

/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark'] .dashboard-container) {
  background: linear-gradient(
    135deg,
    #090e1a 0%,
    #111827 55%,
    #151633 100%
  );
}

:global([data-theme='dark'] .dashboard-light),
:global([data-theme='dark'] .dashboard-glow-top),
:global([data-theme='dark'] .dashboard-glow-bottom),
:global([data-theme='dark'] .dashboard-glow-right) {
  display: none;
}

:global([data-theme='dark'] .mobile-menu-button) {
  background: #1e293b;

  border-color: #334155;

  color: #a5b4fc;
}

:global([data-theme='dark'] .mobile-menu-button:hover) {
  background: #334155;
}

:global([data-theme='dark'] .dashboard-content) {
  scrollbar-color: #475569 transparent;
}

/* ========================================
   Responsive
======================================== */

@media (min-width: 1024px) {

  .sidebar-overlay {
    display: none;
  }

}

@media (max-width: 1023px) {

  .sidebar-container {
    position: fixed;

    top: 0;
    bottom: 0;
    left: 0;

    transform: translateX(-100%);
    visibility: hidden;

    transition:
      transform 300ms ease,
      visibility 300ms;
  }

  .sidebar-container.sidebar-open {
    transform: translateX(0);
    visibility: visible;
  }

  .mobile-menu-button {
    display: flex;
  }

  .dashboard-main {
    padding: 14px;
    gap: 12px;
  }

}

@media (max-width: 640px) {

  .dashboard-main {
    padding: 10px;
    gap: 10px;
  }

}

/* ========================================
   Overlay Animation
======================================== */

.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 250ms ease;
}

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .sidebar-container,
  .mobile-menu-button,
  .overlay-enter-active,
  .overlay-leave-active {
    transition: none;
  }

}

</style>
