<script setup lang="ts">
import IconField from "primevue/iconfield";
import InputIcon from "primevue/inputicon";
import InputText from "primevue/inputtext";
import type {
  IBasePrimeProps,
  IBasePrimeEmits,
} from "../../../interfaces/global/PrimeInput";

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
  <div class="flex flex-column gap-2 mb-3">
    <label v-if="label" class="font-semibold">
      {{ label }}
      <span v-if="required">*</span>
    </label>

    <IconField class="w-full">
      <InputIcon v-if="icon" :class="icon" />
      <InputText
        :model-value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :invalid="!!error"
        class="w-full"
        @input="handleInput"
      />
    </IconField>

    <small v-if="error">
      {{ error }}
    </small>
  </div>
</template>
