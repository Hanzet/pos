<script setup lang="ts">
import RadioButton from "primevue/radiobutton";
import type {
  IBasePrimeRadioGroupProps,
  IBasePrimeRadioGroupEmits,
} from "../../../interfaces/global/PrimeRadio";

withDefaults(defineProps<IBasePrimeRadioGroupProps>(), {
  disabled: false,
  required: false,
});

const emit = defineEmits<IBasePrimeRadioGroupEmits>();
</script>

<template>
  <div class="flex flex-column gap-2 mb-3">
    <label v-if="label" class="font-semibold">
      {{ label }}
      <span v-if="required">*</span>
    </label>

    <div
      v-for="option in options"
      :key="String(option.value)"
      class="flex align-items-center gap-2"
    >
      <RadioButton
        :model-value="modelValue"
        :value="option.value"
        :name="name"
        :input-id="`${name}-${String(option.value)}`"
        :disabled="disabled"
        :invalid="!!error"
        @update:model-value="emit('update:modelValue', $event)"
      />
      <label :for="`${name}-${String(option.value)}`">
        {{ option.label }}
      </label>
    </div>

    <small v-if="error">
      {{ error }}
    </small>
  </div>
</template>
