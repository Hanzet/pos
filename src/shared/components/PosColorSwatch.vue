<script setup lang="ts">
import type { IPosColorSwatchProps } from "../interfaces/PosColorSwatch";

defineProps<IPosColorSwatchProps>();
</script>

<template>
  <button
    type="button"
    role="radio"
    :aria-checked="selected"
    :aria-label="label"
    :title="label"
    :class="[
      'size-7 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
      selected ? 'scale-110 border-on-surface' : 'border-outline-variant',
    ]"
    :style="{ backgroundColor: color }"
  />
</template>
