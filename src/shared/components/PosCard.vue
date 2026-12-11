<script setup lang="ts">
import PosHeading from "./PosHeading.vue";
import type { IPosCardProps } from "@/shared/interfaces/PosCard";

defineProps<IPosCardProps>();
</script>

<template>
  <div
    class="flex flex-col gap-4 rounded-xl border border-border bg-card py-4 text-sm text-card-foreground shadow-sm"
  >
    <div
      v-if="$slots.header || $slots.title || $slots.subtitle || title || subtitle"
      class="flex flex-col gap-1.5 px-6 text-center"
    >
      <slot name="header" />
      <PosHeading v-if="$slots.title || title" :level="3" variant="title">
        <slot name="title">{{ title }}</slot>
      </PosHeading>
      <p v-if="$slots.subtitle || subtitle" class="text-muted-foreground">
        <slot name="subtitle">{{ subtitle }}</slot>
      </p>
    </div>

    <div class="px-6">
      <slot />
    </div>

    <div v-if="$slots.footer" class="flex items-center px-6">
      <slot name="footer" />
    </div>
  </div>
</template>
