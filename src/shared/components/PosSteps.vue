<script setup lang="ts">

import PosStep from "./PosStep.vue";
import type {
  IPosStepsProps,
  IPosStep,
} from "../interfaces/PosSteps";

const props = withDefaults(defineProps<IPosStepsProps>(), {
  activeStep: 0,
  readonly: true,
});

const statusOf = (index: number): "complete" | "current" | "upcoming" => {
  if (index < props.activeStep) return "complete";
  if (index === props.activeStep) return "current";
  return "upcoming";
};

const onSelect = (step: IPosStep) => {
  if (props.readonly) return;
  step.command?.();
};
</script>

<template>
  <ol class="flex w-full items-center">
    <li
      v-for="(step, index) in model"
      :key="step.label"
      class="flex items-center gap-2"
      :class="{ 'flex-1': index < model.length - 1 }"
    >
      <PosStep
        :label="step.label"
        :index="index"
        :status="statusOf(index)"
        :disabled="readonly"
        @click="onSelect(step)"
      />
      <span v-if="index < model.length - 1" class="h-px flex-1 bg-outline-variant" />
    </li>
  </ol>
</template>
