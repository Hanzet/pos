<script setup lang="ts">
import type { IPosDotProps } from "../interfaces/PosDot";

withDefaults(defineProps<IPosDotProps>(), {
  active: false,
});
</script>

<template>
  <span
    :class="[
      'size-3.5 rounded-full border-2',
      active ? 'border-primary bg-primary' : 'border-outline',
    ]"
  />
</template>
