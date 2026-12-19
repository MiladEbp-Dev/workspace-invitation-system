<script setup lang="ts">

defineProps<{
  userName: string
}>()

const emit = defineEmits<{
  'create-workspace': []
  'explore-workspaces': []
}>()

</script>

<template>

  <section class="welcome-banner">

    <!-- Background Effects -->

    <div class="banner-glow-left" aria-hidden="true"></div>

    <div class="banner-glow-right" aria-hidden="true"></div>

    <div class="banner-grid" aria-hidden="true"></div>


    <!-- Welcome Content -->

    <div class="banner-content">

      <span class="banner-eyebrow">

        YOUR WORKSPACE

      </span>

      <h1 class="banner-title">

        Welcome back, {{ userName }}!

      </h1>

      <p class="banner-description">

        Organize your work, create workspaces and collaborate
        with your team.

      </p>


      <!-- Actions -->

      <div class="banner-actions">

        <button
          type="button"
          class="banner-button banner-button-primary"
          @click="emit('create-workspace')"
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


        <button
          type="button"
          class="banner-button banner-button-secondary"
          @click="emit('explore-workspaces')"
        >

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >

            <path d="M4 12h16M14 6l6 6-6 6" />

          </svg>

          <span>Explore Workspaces</span>

        </button>

      </div>

    </div>


    <!-- 3D Illustration -->

    <div class="banner-visual" aria-hidden="true">

      <div class="visual-glow"></div>


      <!-- Orbital Rings -->

      <div class="orbit-system">

        <div class="orbit-ring orbit-ring-primary">

          <div class="orbit-particle-track">

            <div class="orbit-particle"></div>

          </div>

        </div>

        <div class="orbit-ring orbit-ring-secondary">

          <div class="orbit-particle-track orbit-particle-reverse">

            <div class="orbit-particle orbit-particle-small"></div>

          </div>

        </div>

      </div>


      <!-- Main Floating Cube -->

      <div class="cube-float-wrapper main-cube-wrapper">

        <div class="glass-cube main-cube">

          <div class="cube-face cube-front"></div>

          <div class="cube-face cube-back"></div>

          <div class="cube-face cube-left"></div>

          <div class="cube-face cube-right"></div>

          <div class="cube-face cube-top">

            <span class="cube-logo">W</span>

          </div>

          <div class="cube-face cube-bottom"></div>

        </div>

      </div>


      <!-- Small Left Cube -->

      <div class="cube-float-wrapper small-cube-left-wrapper">

        <div class="glass-cube small-cube-left">

          <div class="cube-face cube-front"></div>

          <div class="cube-face cube-back"></div>

          <div class="cube-face cube-left"></div>

          <div class="cube-face cube-right"></div>

          <div class="cube-face cube-top"></div>

          <div class="cube-face cube-bottom"></div>

        </div>

      </div>


      <!-- Small Right Cube -->

      <div class="cube-float-wrapper small-cube-right-wrapper">

        <div class="glass-cube small-cube-right">

          <div class="cube-face cube-front"></div>

          <div class="cube-face cube-back"></div>

          <div class="cube-face cube-left"></div>

          <div class="cube-face cube-right"></div>

          <div class="cube-face cube-top"></div>

          <div class="cube-face cube-bottom"></div>

        </div>

      </div>


      <!-- Floating Stars -->

      <span class="visual-star visual-star-one"></span>

      <span class="visual-star visual-star-two"></span>

      <span class="visual-star visual-star-three"></span>

    </div>

  </section>

</template>

<style scoped>

/* ========================================
   Welcome Banner
======================================== */

.welcome-banner {
  position: relative;
  isolation: isolate;

  display: flex;
  align-items: center;

  width: 100%;
  min-height: 220px;

  padding: 26px 30px;

  overflow: hidden;

  border: 1px solid rgb(165 180 252 / 40%);
  border-radius: 18px;

  background:
    radial-gradient(
      ellipse at 100% 0%,
      rgb(139 92 246 / 40%),
      transparent 65%
    ),
    linear-gradient(
      115deg,
      #29256f 0%,
      #20296e 35%,
      #3730a3 72%,
      #6246c7 100%
    );

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 15%),
    0 8px 25px rgb(79 70 229 / 15%);
}


/* ========================================
   Background Lighting
======================================== */

.banner-glow-left {
  position: absolute;
  z-index: -1;

  top: -100px;
  left: -100px;

  width: 320px;
  height: 320px;

  border-radius: 50%;

  background: radial-gradient(
    circle,
    rgb(167 139 250 / 35%),
    transparent 70%
  );

  filter: blur(30px);

  pointer-events: none;
}

.banner-glow-right {
  position: absolute;
  z-index: -1;

  right: -80px;
  bottom: -150px;

  width: 500px;
  height: 400px;

  border-radius: 50%;

  background: radial-gradient(
    ellipse,
    rgb(139 92 246 / 45%),
    transparent 70%
  );

  filter: blur(35px);

  pointer-events: none;
}


/* ========================================
   Subtle Background Grid
======================================== */

.banner-grid {
  position: absolute;
  z-index: -1;

  inset: 0;

  background-image:
    linear-gradient(
      rgb(255 255 255 / 2%) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgb(255 255 255 / 2%) 1px,
      transparent 1px
    );

  background-size: 40px 40px;

  mask-image: linear-gradient(
    90deg,
    transparent,
    black
  );

  pointer-events: none;
}


/* ========================================
   Banner Content
======================================== */

.banner-content {
  position: relative;
  z-index: 5;

  width: 60%;
  min-width: 0;
}

.banner-eyebrow {
  display: inline-block;

  margin-bottom: 8px;

  color: #c4b5fd;

  font-size: 10px;
  font-weight: 700;

  letter-spacing: .16em;
}

.banner-title {
  margin: 0;

  color: #ffffff;

  font-size: clamp(24px, 2.5vw, 36px);
  font-weight: 750;

  line-height: 1.2;
  letter-spacing: -.045em;

  overflow-wrap: anywhere;

  text-shadow:
    0 2px 12px rgb(0 0 0 / 10%);
}

.banner-description {
  max-width: 430px;

  margin: 10px 0 0;

  color: #dbe4ff;

  font-size: 13px;
  font-weight: 400;

  line-height: 1.65;
}


/* ========================================
   Banner Actions
======================================== */

.banner-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  gap: 12px;

  margin-top: 18px;
}

.banner-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 9px;

  min-height: 40px;

  padding: 0 16px;

  border: 1px solid transparent;
  border-radius: 10px;

  font-size: 12px;
  font-weight: 650;

  white-space: nowrap;

  transition:
    transform 200ms ease,
    background 200ms ease,
    box-shadow 200ms ease;
}

.banner-button svg {
  width: 17px;
  height: 17px;

  flex-shrink: 0;
}

.banner-button:hover {
  transform: translateY(-2px);
}

.banner-button:active {
  transform: translateY(0);
}

.banner-button:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 3px;
}


/* Primary Button */

.banner-button-primary {
  border-color: rgb(255 255 255 / 95%);

  background: linear-gradient(
    145deg,
    #ffffff,
    #e0e7ff
  );

  color: #4338ca;

  box-shadow:
    inset 0 1px 2px rgb(255 255 255 / 95%),
    0 4px 12px rgb(0 0 0 / 12%);
}

.banner-button-primary:hover {
  background: #ffffff;

  box-shadow:
    0 6px 18px rgb(165 180 252 / 35%);
}


/* Secondary Button */

.banner-button-secondary {
  border-color: rgb(199 210 254 / 30%);

  background: rgb(255 255 255 / 7%);

  color: #ffffff;

  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 8%);
}

.banner-button-secondary:hover {
  background: rgb(255 255 255 / 15%);

  box-shadow:
    0 4px 15px rgb(129 140 248 / 15%);
}


/* ========================================
   3D Visual Container
======================================== */

.banner-visual {
  position: absolute;

  top: 0;
  right: 0;
  bottom: 0;

  width: 42%;

  perspective: 850px;

  pointer-events: none;
}

.visual-glow {
  position: absolute;

  top: 50%;
  left: 55%;

  width: 280px;
  height: 200px;

  border-radius: 50%;

  background: radial-gradient(
    ellipse,
    rgb(167 139 250 / 45%),
    transparent 70%
  );

  filter: blur(20px);

  transform: translate(-50%, -50%);
}


/* ========================================
   Cube Floating Wrappers

   Animation is applied here, not directly
   to the 3D cube.
======================================== */

.cube-float-wrapper {
  position: absolute;

  transform-style: preserve-3d;

  will-change: transform;
}


/* Main Cube Wrapper */

.main-cube-wrapper {
  z-index: 3;

  top: calc(50% - 54px);
  left: calc(55% - 54px);

  animation:
    main-cube-float 3.2s ease-in-out infinite;
}


/* Small Left Cube Wrapper */

.small-cube-left-wrapper {
  z-index: 2;

  top: 23%;
  left: 17%;

  animation:
    small-cube-float 2.7s ease-in-out infinite;

  animation-delay: -.8s;
}


/* Small Right Cube Wrapper */

.small-cube-right-wrapper {
  z-index: 4;

  right: 12%;
  bottom: 19%;

  animation:
    small-cube-float 3.6s ease-in-out infinite;

  animation-delay: -1.4s;
}


/* ========================================
   Glass Cube Structure
======================================== */

.glass-cube {
  --cube-size: 108px;
  --cube-half: calc(var(--cube-size) / 2);

  position: relative;

  width: var(--cube-size);
  height: var(--cube-size);

  transform-style: preserve-3d;

  transform:
    rotateX(-26deg)
    rotateY(-38deg);
}


/* Main Cube */

.main-cube {
  --cube-size: 108px;
}


/* Small Left Cube */

.small-cube-left {
  --cube-size: 25px;

  transform:
    rotateX(-30deg)
    rotateY(30deg)
    rotateZ(8deg);
}


/* Small Right Cube */

.small-cube-right {
  --cube-size: 48px;

  transform:
    rotateX(-26deg)
    rotateY(-35deg);
}


/* ========================================
   Glass Cube Faces
======================================== */

.cube-face {
  position: absolute;

  inset: 0;

  width: 100%;
  height: 100%;

  border: 1px solid rgb(224 231 255 / 80%);
  border-radius: 2px;

  backface-visibility: hidden;

  box-shadow:
    inset 0 0 12px rgb(199 210 254 / 25%),
    inset 0 0 3px rgb(255 255 255 / 80%),
    0 0 8px rgb(165 180 252 / 20%);
}


/* Front Face */

.cube-front {
  transform: translateZ(var(--cube-half));

  background:
    radial-gradient(
      ellipse at 15% 0%,
      rgb(224 231 255 / 65%),
      transparent 65%
    ),
    linear-gradient(
      145deg,
      #747ce4,
      #34358c 65%,
      #6852bc
    );
}


/* Back Face */

.cube-back {
  transform:
    rotateY(180deg)
    translateZ(var(--cube-half));

  background: #353580;
}


/* Right Face */

.cube-right {
  transform:
    rotateY(90deg)
    translateZ(var(--cube-half));

  background:
    radial-gradient(
      ellipse at 100% 0%,
      rgb(216 180 254 / 65%),
      transparent 70%
    ),
    linear-gradient(
      145deg,
      #7666c9,
      #3d287d 60%,
      #a78bfa
    );
}


/* Left Face */

.cube-left {
  transform:
    rotateY(-90deg)
    translateZ(var(--cube-half));

  background: linear-gradient(
    145deg,
    #6366c9,
    #252b75
  );
}


/* Top Face */

.cube-top {
  display: grid;
  place-items: center;

  transform:
    rotateX(90deg)
    translateZ(var(--cube-half));

  background:
    radial-gradient(
      ellipse at 10% 10%,
      rgb(255 255 255 / 60%),
      transparent 65%
    ),
    linear-gradient(
      135deg,
      #b8baf5,
      #7275d7 50%,
      #8171d5
    );

  box-shadow:
    inset 0 0 15px rgb(255 255 255 / 35%),
    0 0 12px rgb(199 210 254 / 25%);
}


/* Bottom Face */

.cube-bottom {
  transform:
    rotateX(-90deg)
    translateZ(var(--cube-half));

  background: linear-gradient(
    135deg,
    #312e81,
    #8b5cf6
  );
}


/* ========================================
   Cube Logo
======================================== */

.cube-logo {
  color: #ffffff;

  font-size: 52px;
  font-weight: 850;

  line-height: 1;

  text-shadow:
    0 0 8px rgb(255 255 255 / 40%),
    0 3px 8px rgb(49 46 129 / 25%);
}


/* ========================================
   Orbital System
======================================== */

.orbit-system {
  position: absolute;
  z-index: 1;

  top: 50%;
  left: 55%;

  width: 320px;
  height: 180px;

  transform: translate(-50%, -50%);
}

.orbit-ring {
  position: absolute;

  top: 50%;
  left: 50%;

  width: 300px;
  height: 100px;

  border: 1px solid rgb(199 210 254 / 40%);
  border-radius: 50%;

  box-shadow:
    0 0 8px rgb(165 180 252 / 8%);
}

.orbit-ring-primary {
  transform:
    translate(-50%, -50%)
    rotate(-28deg);
}

.orbit-ring-secondary {
  width: 270px;
  height: 125px;

  border-color: rgb(199 210 254 / 15%);

  transform:
    translate(-50%, -50%)
    rotate(24deg);
}


/* ========================================
   Moving Orbital Particles
======================================== */

.orbit-particle-track {
  position: absolute;

  inset: 0;

  border-radius: 50%;
}

.orbit-particle {
  position: absolute;

  top: 50%;
  left: 50%;

  width: 8px;
  height: 8px;

  border-radius: 50%;

  background: #ffffff;

  box-shadow:
    0 0 6px #ffffff,
    0 0 12px #c4b5fd,
    0 0 24px #a78bfa;

  offset-path: ellipse(50% 50% at 50% 50%);
  offset-anchor: center;

  animation:
    orbit-travel 5s linear infinite;
}

.orbit-particle-small {
  width: 5px;
  height: 5px;

  opacity: .8;

  animation-duration: 7s;
  animation-direction: reverse;
}


/* ========================================
   Floating Stars
======================================== */

.visual-star {
  position: absolute;

  width: 3px;
  height: 3px;

  border-radius: 50%;

  background: #ffffff;

  box-shadow:
    0 0 7px #ffffff,
    0 0 14px #c4b5fd;

  animation:
    star-pulse 2s ease-in-out infinite;
}

.visual-star-one {
  top: 18%;
  right: 22%;
}

.visual-star-two {
  bottom: 18%;
  left: 22%;

  animation-delay: -.7s;
}

.visual-star-three {
  top: 55%;
  right: 5%;

  animation-delay: -1.3s;
}


/* ========================================
   Cube Animations
======================================== */

@keyframes main-cube-float {

  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-14px);
  }

}

@keyframes small-cube-float {

  0%, 100% {
    transform:
      translateY(0)
      rotateZ(0deg);
  }

  50% {
    transform:
      translateY(-18px)
      rotateZ(7deg);
  }

}


/* Orbital Movement */

@keyframes orbit-travel {

  from {
    offset-distance: 0%;
  }

  to {
    offset-distance: 100%;
  }

}


/* Star Animation */

@keyframes star-pulse {

  0%, 100% {
    opacity: .4;
    transform: scale(.8);
  }

  50% {
    opacity: 1;
    transform: scale(1.3);
  }

}


/* ========================================
   Compact Desktop

   Keep enough space for Workspace Cards.
======================================== */

@media (min-width: 1024px) and (max-height: 900px) {

  .welcome-banner {
    min-height: 186px;

    padding: 18px 28px;
  }

  .banner-eyebrow {
    margin-bottom: 6px;

    font-size: 9px;
  }

  .banner-title {
    font-size: 30px;
  }

  .banner-description {
    margin-top: 7px;

    font-size: 12px;
    line-height: 1.55;
  }

  .banner-actions {
    margin-top: 12px;

    gap: 10px;
  }

  .banner-button {
    min-height: 36px;

    padding: 0 14px;

    font-size: 11px;
  }

  .main-cube {
    --cube-size: 90px;
  }

  .main-cube-wrapper {
    top: calc(50% - 45px);
    left: calc(55% - 45px);
  }

  .cube-logo {
    font-size: 44px;
  }

  .small-cube-left {
    --cube-size: 22px;
  }

  .small-cube-right {
    --cube-size: 40px;
  }

  .orbit-system {
    transform:
      translate(-50%, -50%)
      scale(.85);
  }

}


/* ========================================
   Tablet
======================================== */

@media (max-width: 1100px) {

  .banner-content {
    width: 65%;
  }

  .banner-visual {
    width: 35%;
  }

  .orbit-system {
    transform:
      translate(-50%, -50%)
      scale(.75);
  }

}


/* ========================================
   Mobile
======================================== */

@media (max-width: 640px) {

  .welcome-banner {
    min-height: 200px;

    padding: 22px;

    border-radius: 16px;
  }

  .banner-content {
    width: 100%;
  }

  .banner-title {
    font-size: 25px;
  }

  .banner-description {
    max-width: 300px;

    font-size: 12px;
  }

  .banner-visual {
    display: none;
  }

  .banner-actions {
    gap: 8px;

    margin-top: 16px;
  }

  .banner-button {
    min-height: 36px;

    padding: 0 12px;

    font-size: 11px;
  }

}


/* ========================================
   Reduced Motion
======================================== */

@media (prefers-reduced-motion: reduce) {

  .cube-float-wrapper,
  .orbit-particle,
  .visual-star {
    animation: none;
  }

  .banner-button {
    transition: none;
  }

  .banner-button:hover,
  .banner-button:active {
    transform: none;
  }

}

</style>