<script setup lang="ts">
import Checkbox from "primevue/checkbox";
import type {
  IBasePrimeCheckboxProps,
  IBasePrimeCheckboxEmits,
} from "../../../interfaces/global/PrimeCheckbox";

withDefaults(defineProps<IBasePrimeCheckboxProps>(), {
  disabled: false,
  required: false,
});

const emit = defineEmits<IBasePrimeCheckboxEmits>();
</script>

<template>
  <div class="flex align-items-center gap-2 mb-3">
    <Checkbox
      :model-value="modelValue"
      :binary="true"
      :input-id="inputId"
      :disabled="disabled"
      :invalid="!!error"
      @update:model-value="emit('update:modelValue', $event as boolean)"
    />
    <label v-if="label" :for="inputId">
      {{ label }}
      <span v-if="required">*</span>
    </label>

    <small v-if="error">
      {{ error }}
    </small>
  </div>
</template>
