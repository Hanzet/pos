<script setup lang="ts">
import type { IPosTabProps } from "../interfaces/PosTab";

withDefaults(defineProps<IPosTabProps>(), {
  active: false,
});
</script>

<template>
  <button
    type="button"
    role="tab"
    :aria-selected="active"
    :class="[
      '-mb-px cursor-pointer border-b-2 px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
      active
        ? 'border-primary text-on-surface'
        : 'border-transparent text-on-surface-variant hover:text-on-surface',
    ]"
  >
    {{ label }}
  </button>
</template>
