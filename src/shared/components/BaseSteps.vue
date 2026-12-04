<script setup lang="ts">
import { CheckIcon } from "@lucide/vue";
import type {
  IBaseStepsProps,
  IBaseStep,
} from "@/shared/interfaces/BaseSteps";

const props = withDefaults(defineProps<IBaseStepsProps>(), {
  activeStep: 0,
  readonly: true,
});

const onSelect = (step: IBaseStep) => {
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
      <button
        type="button"
        :disabled="readonly"
        :aria-current="index === activeStep ? 'step' : undefined"
        :class="[
          'flex items-center gap-2 text-sm disabled:cursor-default',
          index > activeStep ? 'text-muted-foreground' : 'text-foreground',
        ]"
        @click="onSelect(step)"
      >
        <span
          :class="[
            'flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
            index < activeStep && 'border-primary bg-primary text-primary-foreground',
            index === activeStep && 'border-primary text-primary',
            index > activeStep && 'border-border text-muted-foreground',
          ]"
        >
          <CheckIcon v-if="index < activeStep" class="size-4" />
          <template v-else>{{ index + 1 }}</template>
        </span>
        <span class="whitespace-nowrap">{{ step.label }}</span>
      </button>
      <span v-if="index < model.length - 1" class="h-px flex-1 bg-border" />
    </li>
  </ol>
</template>
