<script setup lang="ts">
import { computed } from 'vue'

type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'outline'
  | 'ghost'

interface ButtonProps {
  size?: ButtonSize
  variant?: ButtonVariant
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
  size: 'md',
  variant: 'primary',
  type: 'button',
  disabled: false,
  loading: false,
  fullWidth: false,
})

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-hover',

  secondary:
    'bg-surface text-content border border-border hover:bg-background',

  danger:
    'bg-error text-white hover:opacity-90',

  outline:
    'border border-primary text-primary hover:bg-primary/10',

  ghost:
    'text-content hover:bg-primary/10',
}

const buttonClasses = computed(() => [
  sizes[props.size],
  variants[props.variant],
  {
    'w-full': props.fullWidth,
    'opacity-50 cursor-not-allowed':
      props.disabled || props.loading,
  },
])
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled || props.loading"
    :aria-busy="props.loading"
    :class="buttonClasses"
    class="
      inline-flex items-center justify-center gap-2
      rounded-button font-medium
      transition-all duration-150
      focus-visible:outline-2
      focus-visible:outline-offset-2
      focus-visible:outline-primary
      enabled:active:scale-[0.98]
      disabled:pointer-events-none
    "
  >
    <span
      v-if="props.loading"
      aria-hidden="true"
      class="
        size-4 shrink-0 animate-spin rounded-full
        border-2 border-current border-t-transparent
      "
    ></span>

    <slot />
  </button>
</template>