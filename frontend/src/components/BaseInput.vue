<script setup lang="ts">
import { computed, ref, useId } from 'vue'

type InputSize = 'sm' | 'md' | 'lg'

type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'search'
  | 'tel'
  | 'url'
  | 'number'

interface InputProps {
  id?: string
  label?: string
  type?: InputType
  size?: InputSize
  placeholder?: string
  error?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  autocomplete?: string
  name?: string
}

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  size: 'md',
  disabled: false,
  readonly: false,
  required: false,
})

const model = defineModel<string | number>({
  required: true,
})

const generatedId = useId()

const inputId = computed(() => props.id || generatedId)

const showPassword = ref(false)

const inputType = computed(() => {
  if (props.type === 'password' && showPassword.value) {
    return 'text'
  }

  return props.type
})

const sizes: Record<InputSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-3 text-sm',
  lg: 'h-12 px-4 text-base',
}

const inputClasses = computed(() => [
  sizes[props.size],
  props.error
    ? 'border-error focus:border-error focus:ring-error/20'
    : 'border-border focus:border-primary focus:ring-primary/20',
])
</script>

<template>
  <div class="w-full space-y-1.5">

    <label
      v-if="props.label"
      :for="inputId"
      class="block text-sm font-medium text-content"
    >
      {{ props.label }}

      <span v-if="props.required" class="text-error">
        *
      </span>
    </label>

    <div class="relative">

      <div
        v-if="$slots.prefix"
        class="
          pointer-events-none absolute inset-y-0 left-3
          flex items-center text-muted
        "
      >
        <slot name="prefix" />
      </div>

      <input
        :id="inputId"
        v-model="model"
        :name="props.name"
        :type="inputType"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        :readonly="props.readonly"
        :required="props.required"
        :autocomplete="props.autocomplete"
        :aria-invalid="Boolean(props.error)"
        :aria-describedby="props.error ? `${inputId}-error` : undefined"
        :class="[
          inputClasses,
          {
            'pl-10': $slots.prefix,
            'pr-16': props.type === 'password',
          },
        ]"
        class="
          w-full rounded-input border bg-surface
          text-content outline-none
          placeholder:text-muted/60
          transition-colors duration-150
          focus:ring-2
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      />

      <button
        v-if="props.type === 'password'"
        type="button"
        :disabled="props.disabled"
        :aria-label="showPassword ? 'Hide password' : 'Show password'"
        class="
          absolute inset-y-0 right-3
          flex items-center text-xs font-medium
          text-muted hover:text-primary
        "
        @click="showPassword = !showPassword"
      >
        {{ showPassword ? 'Hide' : 'Show' }}
      </button>

    </div>

    <p
      v-if="props.error"
      :id="`${inputId}-error`"
      class="text-xs text-error"
    >
      {{ props.error }}
    </p>

  </div>
</template>