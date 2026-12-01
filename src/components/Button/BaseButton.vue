<script setup lang="ts">
import Button from "primevue/button";

interface IPrimeButtonProps {
  label?: string;
  icon?: string;
  severity?:
    | "primary"
    | "secondary"
    | "success"
    | "info"
    | "warn"
    | "help"
    | "danger"
    | "contrast";
  variant?: "outlined" | "text" | "link";
  size?: "small" | "large";
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
}

withDefaults(defineProps<IPrimeButtonProps>(), {
  type: "button",
  severity: "primary",
  disabled: false,
  loading: false,
});
</script>

<template>
  <Button
    :label="label"
    :icon="icon"
    :severity="severity"
    :variant="variant"
    :size="size"
    :disabled="disabled"
    :loading="loading"
    :type="type"
  >
    <slot />
  </Button>
</template>
