<script setup lang="ts">
import IconField from "primevue/iconfield";
import InputIcon from "primevue/inputicon";
import Password from "primevue/password";
import type {
  IBasePrimePasswordProps,
  IBasePrimePasswordEmits,
} from "../../../interfaces/global/PrimePassword";

withDefaults(defineProps<IBasePrimePasswordProps>(), {
  disabled: false,
  required: false,
});

const emit = defineEmits<IBasePrimePasswordEmits>();

const handleInput = (value: string | undefined) => {
  emit("update:modelValue", value ?? "");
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
      <Password
        :model-value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :invalid="!!error"
        :feedback="false"
        toggle-mask
        fluid
        @update:model-value="handleInput"
      />
    </IconField>

    <small v-if="error">
      {{ error }}
    </small>
  </div>
</template>
