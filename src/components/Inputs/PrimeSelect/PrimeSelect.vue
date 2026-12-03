<script setup lang="ts">
import Select from "primevue/select";
import type {
  IBasePrimeSelectProps,
  IBasePrimeSelectEmits,
} from "../../../interfaces/global/PrimeSelect";

withDefaults(defineProps<IBasePrimeSelectProps>(), {
  disabled: false,
  required: false,
});

const emit = defineEmits<IBasePrimeSelectEmits>();
</script>

<template>
  <div class="flex flex-column gap-2 mb-3">
    <label v-if="label" class="font-semibold">
      {{ label }}
      <span v-if="required">*</span>
    </label>

    <Select
      :model-value="modelValue"
      :options="options"
      :option-label="optionLabel"
      :option-value="optionValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :invalid="!!error"
      class="w-full"
      @update:model-value="emit('update:modelValue', $event)"
    />

    <small v-if="error">
      {{ error }}
    </small>
  </div>
</template>
