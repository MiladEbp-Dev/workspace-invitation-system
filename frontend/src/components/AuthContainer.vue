<script setup lang="ts">
import { ref, nextTick, onBeforeUnmount } from 'vue'
import { useRouter, onBeforeRouteUpdate } from 'vue-router'
import { gsap } from 'gsap'

import AuthVisual from '@/components/AuthVisual.vue'

const router = useRouter()

const leftPanel = ref<HTMLElement | null>(null)
const brand = ref<HTMLElement | null>(null)
const formContainer = ref<HTMLElement | null>(null)
const flash = ref<HTMLElement | null>(null)
const glow = ref<HTMLElement | null>(null)
const lightRing = ref<HTMLElement | null>(null)
const pulseRing = ref<HTMLElement | null>(null)

const isAnimating = ref(false)
const currentYear = new Date().getFullYear()

let timeline: gsap.core.Timeline | null = null
let finishTransition: (() => void) | null = null

onBeforeRouteUpdate(async (to, from) => {
  if (to.path === from.path) return

  if (isAnimating.value) return false

  if (
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  ) {
    return
  }

  const panel = leftPanel.value
  const logo = brand.value
  const content = formContainer.value

  if (!panel || !logo || !content) return

  isAnimating.value = true

  const panelRect = panel.getBoundingClientRect()
  const logoRect = logo.getBoundingClientRect()

  const centerX =
    panelRect.left +
    panelRect.width / 2 -
    (logoRect.left + logoRect.width / 2)

  const centerY =
    panelRect.top +
    panelRect.height / 2 -
    (logoRect.top + logoRect.height / 2)

  await new Promise<void>((resolve) => {
    finishTransition = resolve

    timeline = gsap.timeline({
      onComplete: () => {
        finishTransition = null
        resolve()
      },
    })

    // Hide current form
    timeline.to(content, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: 'power2.in',
    })

    // Move logo to center
    timeline.to(
      logo,
      {
        x: centerX,
        y: centerY,
        scale: 1.45,
        duration: 0.65,
        ease: 'power3.inOut',
      },
      '-=0.1',
    )

    // Blue ambient glow
    timeline.to(glow.value, {
      opacity: 1,
      scale: 1.2,
      duration: 0.5,
      ease: 'power2.out',
    })

    // Rotating light ring
    timeline.to(
      lightRing.value,
      {
        opacity: 1,
        rotation: 720,
        duration: 2,
        ease: 'none',
      },
      '-=0.3',
    )

    // Expanding energy waves
    timeline.fromTo(
      pulseRing.value,
      {
        opacity: 0.8,
        scale: 0.5,
      },
      {
        opacity: 0,
        scale: 2.4,
        duration: 0.9,
        repeat: 1,
        ease: 'power2.out',
      },
      '<',
    )

    // Logo breathing effect
    timeline.to(
      logo,
      {
        scale: 1.55,
        duration: 0.45,
        repeat: 3,
        yoyo: true,
        ease: 'sine.inOut',
      },
      '<',
    )

    // Final blue flash
    timeline.to(flash.value, {
      opacity: 0.45,
      duration: 0.2,
      ease: 'power2.out',
    })

    timeline.to(
      glow.value,
      {
        opacity: 0,
        scale: 1.8,
        duration: 0.35,
      },
      '<',
    )

    timeline.to(
      lightRing.value,
      {
        opacity: 0,
        duration: 0.25,
      },
      '<',
    )
  })
})

const removeAfterEach = router.afterEach(
  async (to, from, failure) => {
    if (!isAnimating.value) return

    if (failure && finishTransition) return

    await nextTick()

    if (!brand.value || !formContainer.value) {
      isAnimating.value = false
      return
    }

    timeline = gsap.timeline({
      onComplete: () => {
        isAnimating.value = false
        timeline = null

        gsap.set(
          [
            glow.value,
            lightRing.value,
            pulseRing.value,
            flash.value,
          ],
          {
            clearProps: 'all',
          },
        )
      },
    })

    // Remove final flash
    timeline.to(flash.value, {
      opacity: 0,
      duration: 0.35,
    })

    // Return logo to original position
    timeline.to(
      brand.value,
      {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.65,
        ease: 'power3.inOut',
      },
      '-=0.15',
    )

    // Reveal new form
    timeline.to(
      formContainer.value,
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
      },
      '-=0.2',
    )
  },
)

onBeforeUnmount(() => {
  timeline?.kill()
  finishTransition?.()
  finishTransition = null
  removeAfterEach()
})
</script>

<template>
  <main class="grid min-h-dvh bg-surface lg:grid-cols-2">

    <!-- Left Panel -->
    <section
      ref="leftPanel"
      class="relative isolate flex min-h-dvh
             flex-col overflow-hidden
             px-6 py-5 sm:px-12"
      :aria-busy="isAnimating"
    >

      <!-- Shared Brand -->
      <header class="relative z-30 flex items-center">

        <div
          ref="brand"
          class="relative isolate inline-flex
                 items-center gap-3"
        >

          <!-- Ambient Blue Glow -->
          <div
            ref="glow"
            aria-hidden="true"
            class="brand-glow"
          ></div>

          <!-- Rotating Light Ring -->
          <div
            ref="lightRing"
            aria-hidden="true"
            class="light-ring"
          ></div>

          <!-- Energy Pulse -->
          <div
            ref="pulseRing"
            aria-hidden="true"
            class="pulse-ring"
          ></div>

          <!-- Logo -->
          <div
            class="relative z-10 flex size-10
                   items-center justify-center
                   rounded-xl bg-primary text-xl
                   font-bold text-white shadow-soft"
          >
            W
          </div>

          <!-- Brand Name -->
          <span
            class="relative z-10 text-xl font-bold
                   tracking-tight text-content"
          >
            Workspace<span class="text-primary">.</span>
          </span>

        </div>

      </header>

      <!-- Dynamic Form -->
      <div
        ref="formContainer"
        :inert="isAnimating"
        class="flex flex-1 items-center
               justify-center py-5"
      >
        <div class="w-full max-w-[420px]">
          <RouterView />
        </div>
      </div>

      <!-- Shared Footer -->
      <footer class="text-center text-xs text-muted">
        © {{ currentYear }} Workspace.
        Designed By Milad.
      </footer>

      <!-- Final Blue Flash -->
      <div
        ref="flash"
        aria-hidden="true"
        class="transition-flash"
      ></div>

    </section>

    <!-- Permanent Right Panel -->
    <AuthVisual />

  </main>
</template>

<style scoped>
.brand-glow {
  position: absolute;
  inset: -65px -55px;
  z-index: -1;
  pointer-events: none;
  border-radius: 50%;
  opacity: 0;

  background: radial-gradient(
    ellipse at center,
    rgb(59 130 246 / 40%) 0%,
    rgb(99 102 241 / 22%) 35%,
    rgb(139 92 246 / 12%) 55%,
    transparent 75%
  );

  filter: blur(24px);
}

.light-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 210px;
  height: 210px;

  translate: -50% -50%;

  z-index: -1;
  pointer-events: none;
  border-radius: 50%;
  opacity: 0;

  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    transparent 200deg,
    rgb(99 102 241 / 20%) 250deg,
    #6366f1 290deg,
    #38bdf8 325deg,
    #93c5fd 345deg,
    transparent 360deg
  );

  mask-image: radial-gradient(
    circle,
    transparent 63%,
    black 65%,
    black 67%,
    transparent 69%
  );

  filter: drop-shadow(
    0 0 8px rgb(59 130 246 / 80%)
  );
}

.pulse-ring {
  position: absolute;
  top: 50%;
  left: 50%;

  width: 160px;
  height: 160px;

  translate: -50% -50%;

  z-index: -1;
  pointer-events: none;
  border-radius: 50%;
  opacity: 0;

  border: 1px solid rgb(59 130 246 / 65%);

  box-shadow:
    0 0 20px rgb(59 130 246 / 25%),
    inset 0 0 20px rgb(99 102 241 / 15%);
}

.transition-flash {
  position: absolute;
  inset: 0;

  z-index: 20;
  pointer-events: none;
  opacity: 0;

  background: radial-gradient(
    circle at center,
    #eff6ff 0%,
    #bfdbfe 20%,
    rgb(96 165 250 / 25%) 45%,
    transparent 75%
  );
}
</style>