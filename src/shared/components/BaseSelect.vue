<script setup lang="ts">
import { useId } from "vue";
import type {
  IBaseSelectProps,
  IBaseSelectEmits,
} from "@/shared/interfaces/BaseSelect";

withDefaults(defineProps<IBaseSelectProps>(), {
  disabled: false,
  required: false,
});

const emit = defineEmits<IBaseSelectEmits>();

const selectId = useId();
</script>

<template>
  <div class="mb-3 flex flex-col gap-2">
    <label v-if="label" :for="selectId" class="text-sm leading-none font-medium">
      {{ label }}
      <span v-if="required" class="text-destructive">*</span>
    </label>

    <select
      :id="selectId"
      :value="modelValue"
      :disabled="disabled"
      :required="required"
      :aria-invalid="!!error"
      :class="[
        'h-9 w-full cursor-pointer rounded-md border bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
        error ? 'border-destructive' : 'border-input',
      ]"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>

    <p v-if="error" class="text-sm text-destructive">{{ error }}</p>
  </div>
</template>
