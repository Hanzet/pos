<script setup lang="ts">
import type {
  IPosColorFieldProps,
  IPosColorFieldEmits,
} from "../interfaces/PosColorField";

defineProps<IPosColorFieldProps>();

const emit = defineEmits<IPosColorFieldEmits>();

const onInput = (event: Event) => {
  const value = (event.target as HTMLInputElement).value.toUpperCase();
  emit("update:modelValue", value);
};
</script>

<template>
  <label class="flex flex-col gap-2">
    <span class="font-label text-label-md text-on-surface">{{ label }}</span>
    <span class="flex items-center gap-2 rounded border border-input bg-surface-container-lowest p-1.5">
      <input
        type="color"
        :value="modelValue"
        class="size-8 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
        @input="onInput"
      />
      <span class="font-mono text-mono-sm text-on-surface-variant">{{ modelValue }}</span>
    </span>
  </label>
</template>
