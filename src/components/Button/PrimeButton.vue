<script setup lang="ts">
import Button from "primevue/button";
import type { IPrimeButtonProps } from "../../interfaces/global/PrimeButton";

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
