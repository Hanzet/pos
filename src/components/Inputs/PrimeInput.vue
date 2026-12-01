<script setup lang="ts">
import InputText from "primevue/inputtext";

export interface IBasePrimeProps {
  modelValue: string;
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number" | "tel";
  error?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
}

export interface IBasePrimeEmits {
  "update:modelValue": [value: string];
}

withDefaults(defineProps<IBasePrimeProps>(), {
  type: "text",
  disabled: false,
  readonly: false,
  required: false,
});

const emit = defineEmits<IBasePrimeEmits>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;

  emit("update:modelValue", target.value);
};
</script>

<template>
  <div>
    <label v-if="label">
      {{ label }}
      <span v-if="required">*</span>
    </label>

    <InputText
      :model-value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :invalid="!!error"
      class="base-input__field"
      @input="handleInput"
    />

    <small v-if="error">
      {{ error }}
    </small>
  </div>
</template>
