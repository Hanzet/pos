<script setup lang="ts">
import { computed } from "vue";
import { Loader2Icon } from "@lucide/vue";
import type { IBaseButtonProps } from "@/shared/interfaces/BaseButton";

const props = withDefaults(defineProps<IBaseButtonProps>(), {
  type: "button",
  variant: "default",
  size: "default",
  disabled: false,
  loading: false,
});

const variantClasses: Record<NonNullable<IBaseButtonProps["variant"]>, string> = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-muted text-foreground hover:bg-muted/80",
  destructive: "bg-destructive text-white hover:bg-destructive/90",
  outline: "border border-border bg-background hover:bg-muted",
  ghost: "hover:bg-muted",
  link: "text-primary underline-offset-4 hover:underline",
};

const sizeClasses: Record<NonNullable<IBaseButtonProps["size"]>, string> = {
  default: "h-9 px-4 text-sm",
  sm: "h-8 px-3 text-sm",
  lg: "h-10 px-6 text-base",
};

const classes = computed(() => [
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  variantClasses[props.variant],
  props.variant === "link" ? "h-auto p-0" : sizeClasses[props.size],
]);
</script>

<template>
  <button :type="type" :disabled="disabled || loading" :class="classes">
    <Loader2Icon v-if="loading" class="size-4 animate-spin" />
    <component :is="icon" v-else-if="icon" class="size-4" />
    <span v-if="label">{{ label }}</span>
    <slot />
  </button>
</template>
