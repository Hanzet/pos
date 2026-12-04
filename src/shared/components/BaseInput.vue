<script setup lang="ts">
import { useId } from "vue";
import type {
  IBaseInputProps,
  IBaseInputEmits,
} from "@/shared/interfaces/BaseInput";

withDefaults(defineProps<IBaseInputProps>(), {
  type: "text",
  disabled: false,
  readonly: false,
  required: false,
});

const emit = defineEmits<IBaseInputEmits>();

const inputId = useId();
</script>

<template>
  <div class="mb-3 flex flex-col gap-2">
    <label v-if="label" :for="inputId" class="text-sm leading-none font-medium">
      {{ label }}
      <span v-if="required" class="text-destructive">*</span>
    </label>

    <div class="relative">
      <component
        :is="icon"
        v-if="icon"
        class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <input
        :id="inputId"
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :aria-invalid="!!error"
        :class="[
          'h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
          icon ? 'pl-8' : '',
          error ? 'border-destructive' : 'border-input',
        ]"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
    </div>

    <p v-if="error" class="text-sm text-destructive">{{ error }}</p>
  </div>
</template>
