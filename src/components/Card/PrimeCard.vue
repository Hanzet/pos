<script setup lang="ts">
import Card from "primevue/card";
import type { IBasePrimeCardProps } from "../../interfaces/global/PrimeCard";

defineProps<IBasePrimeCardProps>();
</script>

<template>
  <Card>
    <template v-if="$slots.header" #header>
      <slot name="header" />
    </template>
    <template #title>
      <slot name="title">{{ title }}</slot>
    </template>
    <template #subtitle>
      <slot name="subtitle">{{ subtitle }}</slot>
    </template>
    <template #content>
      <slot />
    </template>
    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </Card>
</template>
