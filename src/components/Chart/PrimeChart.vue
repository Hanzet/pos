<script setup lang="ts">
import Chart from "primevue/chart";
import type { IBasePrimeChartProps } from "../../interfaces/global/PrimeChart";

withDefaults(defineProps<IBasePrimeChartProps>(), {
  options: undefined,
  width: undefined,
  height: undefined,
});
</script>

<template>
  <Chart
    :type="type"
    :data="data"
    :options="options"
    :width="width"
    :height="height"
  />
</template>
