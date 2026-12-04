<script setup lang="ts">
import { ref, useId } from "vue";
import { EyeIcon, EyeOffIcon } from "@lucide/vue";
import type {
  IBasePasswordProps,
  IBasePasswordEmits,
} from "@/shared/interfaces/BasePassword";

withDefaults(defineProps<IBasePasswordProps>(), {
  disabled: false,
  required: false,
});

const emit = defineEmits<IBasePasswordEmits>();

const inputId = useId();
const showPassword = ref(false);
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
        :type="showPassword ? 'text' : 'password'"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :aria-invalid="!!error"
        :class="[
          'h-9 w-full min-w-0 rounded-md border bg-transparent py-1 pr-9 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
          icon ? 'pl-8' : 'pl-3',
          error ? 'border-destructive' : 'border-input',
        ]"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
      <button
        type="button"
        :disabled="disabled"
        :aria-label="showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'"
        class="absolute top-1/2 right-1 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
        @click="showPassword = !showPassword"
      >
        <EyeOffIcon v-if="showPassword" class="size-4" />
        <EyeIcon v-else class="size-4" />
      </button>
    </div>

    <p v-if="error" class="text-sm text-destructive">{{ error }}</p>
  </div>
</template>
