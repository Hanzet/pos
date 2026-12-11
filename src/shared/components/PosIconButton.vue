<script setup lang="ts">
import { computed } from "vue";
import type { IPosIconButtonProps } from "../interfaces/PosIconButton";

const props = withDefaults(defineProps<IPosIconButtonProps>(), {
  variant: "ghost",
  size: "md",
  disabled: false,
  type: "button",
});

const variantClasses: Record<NonNullable<IPosIconButtonProps["variant"]>, string> = {
  ghost: "text-on-surface-variant hover:bg-muted hover:text-on-surface",
  outline:
    "border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container",
  solid: "bg-primary text-on-primary shadow-lg hover:opacity-90",
};

const sizeClasses: Record<NonNullable<IPosIconButtonProps["size"]>, { box: string; icon: string }> = {
  sm: { box: "size-7 rounded-sm", icon: "size-4" },
  md: { box: "size-10 rounded", icon: "size-5" },
  lg: { box: "size-12 rounded-full", icon: "size-5" },
};

const classes = computed(() => [
  "inline-flex cursor-pointer items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  variantClasses[props.variant],
  sizeClasses[props.size].box,
]);
</script>

<template>
  <button :type="type" :disabled="disabled" :aria-label="label" :class="classes">
    <component :is="icon" :class="sizeClasses[size].icon" />
  </button>
</template>
