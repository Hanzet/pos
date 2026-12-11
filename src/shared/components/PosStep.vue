<script setup lang="ts">
import { computed } from "vue";
import { CheckIcon } from "@lucide/vue";
import type { IPosStepProps } from "../interfaces/PosStep";

const props = withDefaults(defineProps<IPosStepProps>(), {
  disabled: false,
});

const isComplete = computed(() => props.status === "complete");
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    :aria-current="status === 'current' ? 'step' : undefined"
    :class="[
      'flex items-center gap-2 text-sm disabled:cursor-default',
      status === 'upcoming' ? 'text-on-surface-variant' : 'text-on-surface',
    ]"
  >
    <span
      :class="[
        'flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
        isComplete && 'border-primary bg-primary text-on-primary',
        status === 'current' && 'border-primary text-primary',
        status === 'upcoming' && 'border-outline-variant text-on-surface-variant',
      ]"
    >
      <CheckIcon v-if="isComplete" class="size-4" />
      <template v-else>{{ index + 1 }}</template>
    </span>
    <span class="whitespace-nowrap">{{ label }}</span>
  </button>
</template>
