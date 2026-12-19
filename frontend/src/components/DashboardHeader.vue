<script setup lang="ts">

import { computed } from 'vue'

import { useAuthStore } from '@/stores/auth.store'
import { useThemeStore } from '@/stores/theme.store'

const authStore = useAuthStore()

const themeStore = useThemeStore()

// User Information

const userName = computed(() => {

  return authStore.user?.name || 'Guest'

})

const userInitial = computed(() => {

  return userName.value.charAt(0).toUpperCase()

})

// Theme

const isDark = computed(() => {

  return themeStore.theme === 'dark'

})

</script>

<template>

  <header class="dashboard-header">

    <div class="header-actions">

      <!-- Search -->



      <!-- Theme Toggle -->



      <!-- User Information -->

      <div class="header-user">

        <div class="user-avatar">

          <span>{{ userInitial }}</span>

        </div>

        <span class="user-name">

          {{ userName }}

        </span>

      </div>

    </div>

  </header>

</template>

<style scoped>

/* ========================================
   Floating Header
======================================== */

.dashboard-header {
  position: relative;
  z-index: 20;

  display: flex;
  align-items: center;
  justify-content: flex-end;

  width: 100%;
  min-width: 0;
  min-height: 56px;

  padding: 4px 8px;

  background: transparent;
}


/* ========================================
   Header Actions
======================================== */

.header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;

  gap: 14px;

  min-width: 0;
}


/* ========================================
   Glass Search
======================================== */




/* ========================================
   Circular Glass Theme Button
======================================== */

.header-icon-button {
  position: relative;

  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  flex-shrink: 0;

  border: 1px solid rgb(255 255 255 / 90%);
  border-radius: 50%;

  background: linear-gradient(
    145deg,
    rgb(255 255 255 / 95%),
    rgb(224 231 255 / 55%)
  );

  color: #4f46a5;

  backdrop-filter: blur(12px);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 95%),
    inset 0 -2px 5px rgb(129 140 248 / 8%),
    0 4px 12px rgb(79 70 229 / 10%);

  transition:
    transform 250ms ease,
    background 250ms ease,
    color 250ms ease,
    box-shadow 250ms ease;
}

.header-icon-button:hover {
  color: #4f46e5;

  background: #ffffff;

  transform: translateY(-3px);

  box-shadow:
    0 6px 18px rgb(79 70 229 / 18%),
    0 0 12px rgb(129 140 248 / 12%);
}

.header-icon-button:active {
  transform: scale(.94);
}

.theme-icon {
  width: 20px;
  height: 20px;
}


/* ========================================
   User Information
======================================== */

.header-user {
  display: flex;
  align-items: center;

  gap: 11px;

  min-width: 0;

  padding-left: 4px;
}

.user-name {
  max-width: 150px;

  overflow: hidden;

  color: var(--color-content);

  font-size: 13px;
  font-weight: 600;

  text-overflow: ellipsis;
  white-space: nowrap;
}


/* ========================================
   3D Glass Avatar
======================================== */

.user-avatar {
  position: relative;

  display: grid;
  place-items: center;

  width: 44px;
  height: 44px;

  flex-shrink: 0;

  overflow: hidden;

  border: 1px solid rgb(196 181 253 / 85%);
  border-radius: 50%;

  background:
    radial-gradient(
      circle at 28% 18%,
      rgb(255 255 255 / 45%),
      transparent 38%
    ),
    linear-gradient(
      145deg,
      #a78bfa 0%,
      #818cf8 25%,
      #6366f1 55%,
      #4338ca 85%,
      #7c3aed 100%
    );

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 40%),
    inset -3px -4px 8px rgb(49 46 129 / 30%),
    0 4px 12px rgb(79 70 229 / 25%),
    0 0 15px rgb(139 92 246 / 12%);
}

.user-avatar span {
  position: relative;

  color: #ffffff;

  font-size: 17px;
  font-weight: 700;

  text-shadow:
    0 1px 3px rgb(49 46 129 / 45%);
}


/* ========================================
   Keyboard Accessibility
======================================== */

.header-icon-button:focus-visible {
  outline: 2px solid #818cf8;
  outline-offset: 4px;
}


/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .header-search {
  border-color: rgb(129 140 248 / 20%);

  background: linear-gradient(
    145deg,
    rgb(30 41 59 / 85%),
    rgb(30 27 75 / 45%)
  );

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 5%),
    0 4px 15px rgb(0 0 0 / 15%);
}

:global([data-theme='dark']) .search-icon {
  color: #a5b4fc;
}

:global([data-theme='dark']) .search-input::placeholder {
  color: #94a3b8;
}

:global([data-theme='dark']) .header-icon-button {
  border-color: rgb(129 140 248 / 25%);

  background: linear-gradient(
    145deg,
    #252d4d,
    #171e36
  );

  color: #c4b5fd;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 7%),
    0 4px 15px rgb(0 0 0 / 20%);
}

:global([data-theme='dark']) .header-icon-button:hover {
  color: #e0e7ff;

  background: #312e81;

  box-shadow:
    0 0 18px rgb(99 102 241 / 20%);
}


/* ========================================
   Responsive
======================================== */

@media (max-width: 1280px) {

  .header-search {
    width: 280px;
  }

  .header-actions {
    gap: 12px;
  }

}

@media (max-width: 768px) {

  .header-search {
    display: none;
  }

  .dashboard-header {
    padding: 4px;
  }

  .header-actions {
    gap: 10px;
  }

}

@media (max-width: 480px) {

  .user-name {
    display: none;
  }

  .header-icon-button,
  .user-avatar {
    width: 40px;
    height: 40px;
  }

}


/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .header-icon-button,
  .header-search {
    transition: none;
  }

  .header-icon-button:hover,
  .header-icon-button:active {
    transform: none;
  }

}

</style>