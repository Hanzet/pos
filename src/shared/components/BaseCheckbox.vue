<script setup lang="ts">
import { computed, useId } from "vue";
import type {
  IBaseCheckboxProps,
  IBaseCheckboxEmits,
} from "@/shared/interfaces/BaseCheckbox";

const props = withDefaults(defineProps<IBaseCheckboxProps>(), {
  disabled: false,
  required: false,
});

const emit = defineEmits<IBaseCheckboxEmits>();

const generatedId = useId();
const checkboxId = computed(() => props.inputId ?? generatedId);
</script>

<template>
  <div class="mb-3 flex flex-col gap-2">
    <div class="flex items-center gap-2">
      <input
        :id="checkboxId"
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        class="size-4 cursor-pointer accent-primary disabled:cursor-not-allowed"
        @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      />
      <label v-if="label" :for="checkboxId" class="text-sm leading-none font-medium">
        {{ label }}
        <span v-if="required" class="text-destructive">*</span>
      </label>
    </div>

    <p v-if="error" class="text-sm text-destructive">{{ error }}</p>
  </div>
</template>
