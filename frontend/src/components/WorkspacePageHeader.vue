<script setup lang="ts">

const emit = defineEmits<{
  createWorkspace: []
}>()

</script>

<template>

  <section class="workspace-page-header">

    <div class="page-heading">

      <div class="heading-icon">

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m12 2 10 5-10 5L2 7l10-5Z" />
          <path d="m2 12 10 5 10-5" />
          <path d="m2 17 10 5 10-5" />
        </svg>

      </div>

      <div class="heading-information">

        <h1>Your Workspaces</h1>

        <p>
          Manage your spaces and collaborate with your team.
        </p>

      </div>

    </div>

    <button
      type="button"
      class="create-button"
      @click="emit('createWorkspace')"
    >

      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path d="M12 5v14M5 12h14" />
      </svg>

      <span>Create Workspace</span>

    </button>

  </section>

</template>

<style scoped>

.workspace-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 20px;

  padding: 12px 4px 18px;
}

.page-heading {
  display: flex;
  align-items: center;

  gap: 16px;

  min-width: 0;
}


/* Heading Icon */

.heading-icon {
  position: relative;

  display: grid;
  place-items: center;

  width: 60px;
  height: 60px;

  flex-shrink: 0;

  border: 1px solid rgb(255 255 255 / 90%);
  border-radius: 17px;

  background: linear-gradient(
    145deg,
    #ffffff,
    #e9e2ff 55%,
    #c4b5fd
  );

  color: #6334db;

  box-shadow:
    inset 0 2px 3px rgb(255 255 255 / 90%),
    0 6px 16px rgb(109 40 217 / 15%);
}

.heading-icon svg {
  width: 33px;
  height: 33px;

  filter: drop-shadow(
    0 3px 4px rgb(109 40 217 / 25%)
  );
}


/* Heading Information */

.heading-information {
  min-width: 0;
}

.heading-information h1 {
  margin: 0;

  color: var(--color-content);

  font-size: clamp(22px, 2.2vw, 29px);
  font-weight: 750;

  letter-spacing: -.04em;
  line-height: 1.3;
}

.heading-information p {
  margin: 5px 0 0;

  color: var(--color-muted);

  font-size: 13px;
  line-height: 1.6;
}


/* Create Button */

.create-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  gap: 9px;

  min-height: 43px;

  padding: 0 18px;

  border: 1px solid rgb(196 181 253 / 50%);
  border-radius: 12px;

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #6366f1 45%,
    #4338ca
  );

  color: #ffffff;

  font-size: 12px;
  font-weight: 650;

  box-shadow:
    inset 0 1px 3px rgb(255 255 255 / 25%),
    0 5px 14px rgb(79 70 229 / 25%);

  transition:
    transform 200ms ease,
    box-shadow 200ms ease;
}

.create-button svg {
  width: 19px;
  height: 19px;
}

.create-button:hover {
  transform: translateY(-2px);

  box-shadow:
    inset 0 1px 3px rgb(255 255 255 / 25%),
    0 8px 20px rgb(79 70 229 / 35%);
}

.create-button:active {
  transform: translateY(0);
}

.create-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}


/* Dark Mode */

:global([data-theme='dark']) .heading-icon {
  border-color: rgb(167 139 250 / 25%);

  background: linear-gradient(
    145deg,
    #39316c,
    #27234e
  );

  color: #c4b5fd;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 10%),
    0 5px 16px rgb(0 0 0 / 20%);
}


/* Responsive */

@media (max-width: 640px) {

  .workspace-page-header {
    align-items: stretch;
    flex-direction: column;

    gap: 15px;
  }

  .heading-icon {
    width: 48px;
    height: 48px;

    border-radius: 13px;
  }

  .heading-icon svg {
    width: 27px;
    height: 27px;
  }

  .heading-information h1 {
    font-size: 22px;
  }

  .heading-information p {
    font-size: 12px;
  }

  .create-button {
    align-self: flex-start;
  }

}

@media (prefers-reduced-motion: reduce) {

  .create-button {
    transition: none;
  }

  .create-button:hover {
    transform: none;
  }

}

</style>