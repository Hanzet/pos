<script setup lang="ts">
import Steps from "primevue/steps";
import type { IBasePrimeStepsProps } from "../../interfaces/global/PrimeSteps";

withDefaults(defineProps<IBasePrimeStepsProps>(), {
  activeStep: 0,
  readonly: true,
});
</script>

<template>
  <Steps :model="model" :active-step="activeStep" :readonly="readonly" />
</template>
