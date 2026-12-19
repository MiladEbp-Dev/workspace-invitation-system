<script setup lang="ts">
const workspaces = [
  { name: 'Design', color: '#818cf8', progress: '75%' },
  { name: 'Development', color: '#38bdf8', progress: '90%' },
  { name: 'Marketing', color: '#f472b6', progress: '60%' },
  { name: 'Product', color: '#34d399', progress: '85%' },
]
</script>

<template>
  <section
    class="relative hidden min-h-dvh flex-col
           items-center justify-center overflow-hidden
           bg-[#100e29] px-10 py-8 text-white lg:flex"
  >

    <!-- Background Effects -->
    <div
      class="absolute -left-32 -top-32 size-96
             rounded-full bg-primary/40 blur-[120px]"
    ></div>

    <div
      class="absolute -bottom-32 -right-32 size-96
             rounded-full bg-accent/30 blur-[120px]"
    ></div>

    <div class="background-grid absolute inset-0"></div>

    <!-- 3D Workspace Preview -->
    <div class="relative z-10 mb-12 w-full max-w-[380px]">

      <div
        class="workspace-preview rounded-3xl
               border border-white/20 bg-white/10
               p-4 backdrop-blur-xl"
      >

        <!-- Window Header -->
        <div class="mb-5 flex items-center justify-between">

          <div class="flex gap-2">
            <span class="size-2.5 rounded-full bg-red-400"></span>
            <span class="size-2.5 rounded-full bg-yellow-400"></span>
            <span class="size-2.5 rounded-full bg-green-400"></span>
          </div>

          <span class="text-xs text-white/40">
            Workspace Overview
          </span>

        </div>

        <h3 class="text-lg font-semibold">
          Your workspaces
        </h3>

        <p class="mb-4 mt-1 text-xs text-white/50">
          Manage everything in one place.
        </p>

        <!-- Workspace Cards -->
        <div class="grid grid-cols-2 gap-3">

          <div
            v-for="workspace in workspaces"
            :key="workspace.name"
            class="rounded-xl border border-white/10
                   bg-white/5 p-3"
          >

            <div
              class="mb-3 flex size-9 items-center
                     justify-center rounded-lg
                     text-base font-semibold"
              :style="{
                backgroundColor: `${workspace.color}25`,
                color: workspace.color,
              }"
            >
              {{ workspace.name.charAt(0) }}
            </div>

            <p class="text-sm font-medium">
              {{ workspace.name }}
            </p>

            <div class="mt-3 h-1.5 rounded-full bg-white/10">

              <div
                class="h-full rounded-full"
                :style="{
                  width: workspace.progress,
                  backgroundColor: workspace.color,
                }"
              ></div>

            </div>

          </div>

        </div>

      </div>

      <!-- Floating Notification -->
      <div
        class="floating-card absolute -bottom-5 -right-4
               flex items-center gap-3 rounded-2xl
               border border-white/15 bg-[#252044]
               p-3 shadow-2xl"
      >

        <div
          class="flex size-9 items-center justify-center
                 rounded-full bg-emerald-500/20
                 text-lg text-emerald-400"
        >
          ✓
        </div>

        <div>

          <p class="text-xs font-semibold">
            Invitation accepted
          </p>

          <p class="mt-1 text-xs text-white/50">
            Your team is growing.
          </p>

        </div>

      </div>

    </div>

    <!-- Marketing Content -->
    <div class="relative z-10 max-w-md text-center">

      <span
        class="mb-3 inline-flex rounded-full
               border border-white/10 bg-white/5
               px-3 py-1.5 text-xs
               font-medium text-violet-300"
      >
        A BETTER WAY TO WORK
      </span>

      <h2 class="text-3xl font-bold leading-tight xl:text-4xl">

        Great work starts

        <span class="text-violet-400">
          together.
        </span>

      </h2>

      <p class="mt-3 text-sm leading-relaxed text-white/60">
        Create workspaces, invite your team and collaborate
        in one powerful platform.
      </p>

    </div>

  </section>
</template>

<style scoped>
.background-grid {
  background-image:
    linear-gradient(
      rgb(255 255 255 / 3%) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgb(255 255 255 / 3%) 1px,
      transparent 1px
    );

  background-size: 40px 40px;
}

.workspace-preview {
  transform:
    perspective(1200px)
    rotateY(-12deg)
    rotateX(8deg)
    rotateZ(-3deg);

  box-shadow: 25px 35px 80px rgb(0 0 0 / 40%);

  transition: transform 500ms ease;
}

.workspace-preview:hover {
  transform:
    perspective(1200px)
    rotateY(0deg)
    rotateX(0deg)
    rotateZ(0deg);
}

.floating-card {
  animation: floating 4s ease-in-out infinite;
}

@keyframes floating {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

@media (max-height: 750px) {
  .workspace-preview {
    transform:
      perspective(1200px)
      rotateY(-12deg)
      rotateX(8deg)
      rotateZ(-3deg)
      scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating-card {
    animation: none;
  }

  .workspace-preview {
    transition: none;
  }
}
</style>