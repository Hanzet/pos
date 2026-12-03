<script setup lang="ts">
import ProgressSpinner from "primevue/progressspinner";
import type { IBasePrimeLoaderProps } from "../../interfaces/global/PrimeLoader";

withDefaults(defineProps<IBasePrimeLoaderProps>(), {
  strokeWidth: 4,
  animationDuration: "2s",
});
</script>

<template>
  <ProgressSpinner
    :stroke-width="strokeWidth"
    :animation-duration="animationDuration"
  />
</template>
