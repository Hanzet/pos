<script setup lang="ts">
import type { IPosCarouselIndicatorProps } from "../interfaces/PosCarouselIndicator";

withDefaults(defineProps<IPosCarouselIndicatorProps>(), {
  active: false,
});
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    :aria-current="active ? 'true' : undefined"
    :class="[
      'size-2 cursor-pointer rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
      active ? 'bg-primary' : 'bg-on-surface-variant/30',
    ]"
  />
</template>
