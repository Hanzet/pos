<script setup lang="ts">
import type { IPosBrandProps } from "../interfaces/PosBrand";

defineProps<IPosBrandProps>();
</script>

<template>
  <div class="flex items-center gap-3">
    <span class="flex size-10 items-center justify-center rounded bg-primary text-on-primary">
      <component :is="icon" class="size-5" />
    </span>
    <div class="flex flex-col">
      <span class="font-headline text-title-lg text-on-surface">{{ name }}</span>
      <span v-if="subtitle" class="font-label text-label-md text-on-surface-variant">
        {{ subtitle }}
      </span>
    </div>
  </div>
</template>
