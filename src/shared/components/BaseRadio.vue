<script setup lang="ts">
import type {
  IBaseRadioGroupProps,
  IBaseRadioGroupEmits,
} from "@/shared/interfaces/BaseRadio";

withDefaults(defineProps<IBaseRadioGroupProps>(), {
  disabled: false,
  required: false,
});

const emit = defineEmits<IBaseRadioGroupEmits>();
</script>

<template>
  <fieldset class="mb-3 flex flex-col gap-2">
    <legend v-if="label" class="mb-2 text-sm leading-none font-medium">
      {{ label }}
      <span v-if="required" class="text-destructive">*</span>
    </legend>

    <div
      v-for="option in options"
      :key="option.value"
      class="flex items-center gap-2"
    >
      <input
        :id="`${name}-${option.value}`"
        type="radio"
        :name="name"
        :value="option.value"
        :checked="modelValue === option.value"
        :disabled="disabled"
        :required="required"
        class="size-4 cursor-pointer accent-primary disabled:cursor-not-allowed"
        @change="emit('update:modelValue', option.value)"
      />
      <label :for="`${name}-${option.value}`" class="text-sm">
        {{ option.label }}
      </label>
    </div>

    <p v-if="error" class="text-sm text-destructive">{{ error }}</p>
  </fieldset>
</template>
