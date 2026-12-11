<script setup lang="ts">
import { computed } from "vue";
import { Loader2Icon } from "@lucide/vue";
import type { IPosButtonProps } from "@/shared/interfaces/PosButton";

const props = withDefaults(defineProps<IPosButtonProps>(), {
  type: "button",
  variant: "default",
  size: "default",
  disabled: false,
  loading: false,
  active: false,
});

const FOCUS_CLASSES =
  "transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<Exclude<NonNullable<IPosButtonProps["variant"]>, "nav">, string> = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-muted text-foreground hover:bg-muted/80",
  destructive: "bg-destructive text-white hover:bg-destructive/90",
  outline: "border border-border bg-background hover:bg-muted",
  ghost: "hover:bg-muted",
  link: "text-primary underline-offset-4 hover:underline",
};

const sizeClasses: Record<NonNullable<IPosButtonProps["size"]>, string> = {
  default: "h-9 px-4 text-sm",
  sm: "h-8 px-3 text-sm",
  lg: "h-10 px-6 text-base",
};

const classes = computed(() => {
  if (props.variant === "nav") {
    return [
      "inline-flex w-full min-h-[40px] cursor-pointer items-center justify-between gap-2 rounded border px-3 py-2.5 text-left text-sm font-medium",
      FOCUS_CLASSES,
      props.active
        ? "border-outline-variant bg-surface-container-lowest text-primary"
        : "border-transparent text-on-surface-variant hover:bg-surface-container hover:text-on-surface",
    ];
  }

  return [
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-medium",
    FOCUS_CLASSES,
    variantClasses[props.variant],
    props.variant === "link" ? "h-auto p-0" : sizeClasses[props.size],
  ];
});
</script>

<template>
  <button :type="type" :disabled="disabled || loading" :class="classes">
    <Loader2Icon v-if="loading" class="size-4 animate-spin" />
    <component :is="icon" v-else-if="icon" class="size-4" />
    <span v-if="label">{{ label }}</span>
    <slot />
  </button>
</template>
