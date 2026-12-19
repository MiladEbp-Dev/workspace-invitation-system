<script setup lang="ts">

type WorkspaceFilter = 'all' | 'owned' | 'joined'

defineProps<{
  total: number
  owned: number
  joined: number
}>()

const search = defineModel<string>('search', {
  required: true,
})

const filter = defineModel<WorkspaceFilter>('filter', {
  required: true,
})

</script>

<template>

  <section class="workspace-toolbar">

    <!-- Search -->

    <div class="search-container">

      <svg
        class="search-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>

      <input
        v-model="search"
        type="search"
        placeholder="Search by workspace name..."
        aria-label="Search workspaces"
        class="search-input"
      />

    </div>


    <!-- Filters -->

    <div
      class="filter-group"
      role="group"
      aria-label="Filter workspaces"
    >

      <button
        type="button"
        class="filter-button"
        :class="{ 'filter-active': filter === 'all' }"
        :aria-pressed="filter === 'all'"
        @click="filter = 'all'"
      >
        All ({{ total }})
      </button>

      <button
        type="button"
        class="filter-button"
        :class="{ 'filter-active': filter === 'owned' }"
        :aria-pressed="filter === 'owned'"
        @click="filter = 'owned'"
      >
        Owned ({{ owned }})
      </button>

      <button
        type="button"
        class="filter-button"
        :class="{ 'filter-active': filter === 'joined' }"
        :aria-pressed="filter === 'joined'"
        @click="filter = 'joined'"
      >
        Joined ({{ joined }})
      </button>

    </div>

  </section>

</template>

<style scoped>

/* ========================================
   Toolbar
======================================== */

.workspace-toolbar {
  display: flex;
  align-items: center;

  gap: 14px;

  width: 100%;
  min-width: 0;
}


/* ========================================
   Search
======================================== */

.search-container {
  display: flex;
  align-items: center;

  flex: 1;

  gap: 10px;

  min-width: 180px;
  max-width: 420px;

  height: 43px;

  padding: 0 15px;

  border: 1px solid rgb(255 255 255 / 95%);
  border-radius: 24px;

  background: rgb(255 255 255 / 65%);

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 80%),
    0 3px 12px rgb(79 70 229 / 6%);

  transition:
    border-color 200ms ease,
    box-shadow 200ms ease;
}

.search-container:focus-within {
  border-color: #a5b4fc;

  box-shadow:
    0 0 0 3px rgb(99 102 241 / 10%);
}

.search-icon {
  width: 19px;
  height: 19px;

  flex-shrink: 0;

  color: var(--color-muted);
}

.search-input {
  width: 100%;
  min-width: 0;

  border: none;
  outline: none;

  background: transparent;

  color: var(--color-content);

  font-size: 12px;
}

.search-input::placeholder {
  color: var(--color-muted);

  opacity: .8;
}


/* ========================================
   Filter Group
======================================== */

.filter-group {
  display: flex;
  align-items: center;
  justify-content: flex-end;

  flex-shrink: 0;

  margin-left: auto;

  gap: 10px;
}

.filter-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 41px;

  padding: 0 17px;

  border: 1px solid rgb(255 255 255 / 90%);
  border-radius: 24px;

  background: rgb(255 255 255 / 55%);

  color: var(--color-content);

  font-size: 12px;
  font-weight: 600;

  white-space: nowrap;

  box-shadow:
    0 3px 10px rgb(79 70 229 / 5%);

  transition:
    background 200ms ease,
    color 200ms ease,
    box-shadow 200ms ease;
}

.filter-button:hover {
  background: rgb(255 255 255 / 95%);
}

.filter-button.filter-active {
  border-color: rgb(196 181 253 / 50%);

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #6366f1,
    #4f46e5
  );

  color: #ffffff;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 20%),
    0 4px 12px rgb(79 70 229 / 20%);
}

.filter-button:focus-visible {
  outline: 2px solid var(--color-primary);

  outline-offset: 3px;
}


/* ========================================
   Dark Mode
======================================== */

:global([data-theme='dark']) .search-container,
:global([data-theme='dark']) .filter-button {
  border-color: rgb(148 163 184 / 15%);

  background: rgb(30 41 59 / 65%);

  box-shadow: none;
}

:global([data-theme='dark']) .filter-button:hover {
  background: rgb(51 65 85 / 85%);
}

:global([data-theme='dark']) .filter-button.filter-active {
  background: linear-gradient(
    135deg,
    #8b5cf6,
    #4f46e5
  );

  color: #ffffff;
}


/* ========================================
   Responsive
======================================== */

@media (max-width: 1200px) {

  .workspace-toolbar {
    flex-wrap: wrap;
  }

  .search-container {
    flex-basis: 100%;

    max-width: none;
    min-width: 0;
  }

  .filter-group {
    margin-left: auto;
  }

}

@media (max-width: 640px) {

  .workspace-toolbar {
    gap: 10px;
  }

  .filter-group {
    width: 100%;

    gap: 6px;

    flex-shrink: 1;
    flex-wrap: wrap;

    min-width: 0;

    justify-content: flex-end;
  }

  .filter-button {
    min-height: 36px;

    padding: 0 12px;

    font-size: 11px;
  }

}


/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .search-container,
  .filter-button {
    transition: none;
  }

}

</style>