<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import Chart from "chart.js/auto";
import type { ChartConfiguration } from "chart.js";
import type { IBaseChartProps } from "@/shared/interfaces/BaseChart";

const props = withDefaults(defineProps<IBaseChartProps>(), {
  options: undefined,
  width: undefined,
  height: undefined,
});

const canvas = ref<HTMLCanvasElement | null>(null);
let chart: Chart | null = null;

const destroyChart = () => {
  chart?.destroy();
  chart = null;
};

const buildChart = () => {
  destroyChart();
  if (!canvas.value) return;

  chart = new Chart(canvas.value, {
    type: props.type,
    data: props.data,
    options: props.options,
  } as ChartConfiguration);
};

onMounted(buildChart);

watch(() => [props.type, props.data, props.options], buildChart);

onBeforeUnmount(destroyChart);
</script>

<template>
  <div
    class="relative"
    :style="{
      width: width ? `${width}px` : '100%',
      height: height ? `${height}px` : undefined,
    }"
  >
    <canvas ref="canvas" />
  </div>
</template>
