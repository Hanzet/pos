<script setup lang="ts">
import type { IPosMenuItemProps } from "../interfaces/PosMenuItem";

defineProps<IPosMenuItemProps>();
</script>

<template>
  <button
    type="button"
    role="menuitem"
    class="flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
  >
    <component :is="icon" v-if="icon" class="size-4" />
    {{ label }}
  </button>
</template>
