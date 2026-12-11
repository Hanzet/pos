<script setup lang="ts">
import { computed } from "vue";
import type { IPosKeypadKeyProps } from "../interfaces/PosKeypadKey";

const props = withDefaults(defineProps<IPosKeypadKeyProps>(), {
  label: undefined,
  icon: undefined,
  ariaLabel: undefined,
  disabled: false,
  variant: "default",
});

const classes = computed(() => [
  "flex min-h-[52px] cursor-pointer items-center justify-center rounded transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  props.variant === "primary"
    ? "bg-primary font-label text-label-lg text-on-primary hover:opacity-90"
    : "border border-outline-variant bg-surface-container-lowest font-mono text-title-lg text-on-surface hover:bg-surface-container",
]);
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    :aria-label="ariaLabel"
    :class="classes"
  >
    <component :is="icon" v-if="icon" class="size-5" />
    <template v-else>{{ label }}</template>
  </button>
</template>
