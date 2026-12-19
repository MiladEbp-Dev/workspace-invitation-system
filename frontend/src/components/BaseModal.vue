<script setup lang="ts">

import {
  ref,
  watch,
  nextTick,
  onBeforeUnmount,
} from 'vue'

const props = withDefaults(
  defineProps<{
    title: string
    size?: 'sm' | 'md' | 'lg' | 'xl'
    closeOnBackdrop?: boolean
  }>(),
  {
    size: 'md',
    closeOnBackdrop: true,
  },
)

const isOpen = defineModel<boolean>({
  required: true,
})

const modalPanel = ref<HTMLElement | null>(null)

let previousFocus: HTMLElement | null = null

function closeModal(): void {
  isOpen.value = false
}

function handleBackdrop(): void {
  if (props.closeOnBackdrop) {
    closeModal()
  }
}

function handleKeydown(event: KeyboardEvent): void {

  if (!isOpen.value) return

  if (event.key === 'Escape') {
    event.preventDefault()
    closeModal()
    return
  }

  if (event.key !== 'Tab') return

  const elements = modalPanel.value?.querySelectorAll<HTMLElement>(
    'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
  )

  const focusable = Array.from(elements ?? []).filter(
    element => element.getClientRects().length > 0,
  )

  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (!first || !last) {
    event.preventDefault()
    modalPanel.value?.focus()
    return
  }

  const activeElement = document.activeElement

  if (!modalPanel.value?.contains(activeElement)) {
    event.preventDefault()
    first.focus()
    return
  }

  if (event.shiftKey && (
    activeElement === first ||
    activeElement === modalPanel.value
  )) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && activeElement === last) {
    event.preventDefault()
    first.focus()
  }

}

watch(
  isOpen,
  async (value) => {

    if (value) {

      previousFocus =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null

      document.addEventListener('keydown', handleKeydown)

      await nextTick()

      if (!isOpen.value) return

      const input = modalPanel.value?.querySelector<HTMLElement>(
        '[data-autofocus]',
      )

      if (input) {
        input.focus()
      } else {
        modalPanel.value?.focus()
      }

    } else {

      document.removeEventListener('keydown', handleKeydown)

      previousFocus?.focus()
      previousFocus = null

    }

  },
  { immediate: true },
)

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown)
  previousFocus?.focus()
})

</script>

<template>

  <Teleport to="body">

    <Transition name="modal">

      <div
        v-if="isOpen"
        class="modal-backdrop"
        @click.self="handleBackdrop"
      >

        <section
          ref="modalPanel"
          class="modal-panel"
          :class="`modal-panel--${size}`"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
          tabindex="-1"
        >

          <div
            class="modal-glow"
            aria-hidden="true"
          ></div>

          <!-- Close Button -->

          <button
            type="button"
            class="modal-close"
            aria-label="Close dialog"
            @click="closeModal"
          >

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>

          </button>

          <!-- Content -->

          <div class="modal-content">

            <slot />

          </div>

          <!-- Footer -->

          <div
            v-if="$slots.footer"
            class="modal-footer"
          >

            <slot name="footer" />

          </div>

        </section>

      </div>

    </Transition>

  </Teleport>

</template>

<style scoped>

/* Backdrop */

.modal-backdrop {
  position: fixed;
  inset: 0;

  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 20px;

  background: rgb(15 23 58 / 48%);

  backdrop-filter: blur(7px);
  -webkit-backdrop-filter: blur(7px);

  overscroll-behavior: contain;
}


/* Modal Panel */

.modal-panel {
  position: relative;
  isolation: isolate;

  width: 100%;
  min-width: 0;

  max-height: calc(100dvh - 40px);

  overflow-y: auto;
  overflow-x: hidden;

  border: 1px solid rgb(255 255 255 / 95%);
  border-radius: 24px;

  background: linear-gradient(
    145deg,
    #ffffff,
    #f7f6ff 55%,
    #eeedff
  );

  box-shadow:
    inset 0 1px 3px rgb(255 255 255 / 90%),
    0 20px 70px rgb(20 20 65 / 25%),
    0 0 50px rgb(99 102 241 / 12%);

  outline: none;

  scrollbar-width: thin;
}


/* Modal Sizes */

.modal-panel--sm {
  max-width: 400px;
}

.modal-panel--md {
  max-width: 500px;
}

.modal-panel--lg {
  max-width: 720px;
}

.modal-panel--xl {
  max-width: 960px;
}


/* Decorative Glow */

.modal-glow {
  position: absolute;

  z-index: -1;

  top: -110px;
  right: -80px;

  width: 300px;
  height: 300px;

  border-radius: 50%;

  background: radial-gradient(
    circle,
    rgb(167 139 250 / 20%),
    transparent 70%
  );

  pointer-events: none;
}


/* Close Button */

.modal-close {
  position: absolute;

  z-index: 2;

  top: 18px;
  right: 18px;

  display: grid;
  place-items: center;

  width: 34px;
  height: 34px;

  border: 1px solid rgb(148 163 184 / 12%);
  border-radius: 10px;

  background: rgb(255 255 255 / 60%);

  color: var(--color-muted);

  transition:
    background 200ms ease,
    transform 200ms ease;
}

.modal-close svg {
  width: 18px;
  height: 18px;
}

.modal-close:hover {
  background: #ede9fe;

  color: #6d28d9;

  transform: rotate(8deg);
}

.modal-close:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}


/* Content */

.modal-content {
  padding: 28px;
}


/* Footer */

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;

  gap: 12px;

  padding: 18px 28px;

  border-top: 1px solid rgb(148 163 184 / 15%);

  background: rgb(255 255 255 / 25%);

  border-radius: 0 0 24px 24px;
}


/* Animation */

.modal-enter-active,
.modal-leave-active {
  transition: opacity 250ms ease;
}

.modal-enter-active .modal-panel,
.modal-leave-active .modal-panel {
  transition:
    transform 280ms cubic-bezier(.16, 1, .3, 1),
    opacity 250ms ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel {
  opacity: 0;

  transform: translateY(18px) scale(.96);
}


/* Dark Mode */

:global([data-theme='dark']) .modal-panel {
  border-color: rgb(167 139 250 / 18%);

  background: linear-gradient(
    145deg,
    #202942,
    #171d35,
    #111827
  );

  box-shadow:
    0 20px 70px rgb(0 0 0 / 40%);
}

:global([data-theme='dark']) .modal-close {
  background: rgb(255 255 255 / 5%);

  border-color: rgb(255 255 255 / 8%);
}

:global([data-theme='dark']) .modal-close:hover {
  background: rgb(139 92 246 / 20%);

  color: #c4b5fd;
}

:global([data-theme='dark']) .modal-footer {
  background: rgb(255 255 255 / 2%);
}


/* Responsive */

@media (max-width: 640px) {

  .modal-backdrop {
    padding: 12px;
  }

  .modal-panel {
    max-height: calc(100dvh - 24px);

    border-radius: 20px;
  }

  .modal-content {
    padding: 22px;
  }

  .modal-footer {
    padding: 16px 22px;

    flex-wrap: wrap;
  }

}


/* Reduced Motion */

@media (prefers-reduced-motion: reduce) {

  .modal-enter-active,
  .modal-leave-active,
  .modal-enter-active .modal-panel,
  .modal-leave-active .modal-panel,
  .modal-close {
    transition: none;
  }

}

</style>