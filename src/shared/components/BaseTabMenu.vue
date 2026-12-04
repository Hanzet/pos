<script setup lang="ts">
import type {
  IBaseTabMenuProps,
  IBaseTabMenuEmits,
} from "@/shared/interfaces/BaseTabMenu";

defineProps<IBaseTabMenuProps>();

const emit = defineEmits<IBaseTabMenuEmits>();
</script>

<template>
  <div>
    <div role="tablist" class="flex gap-1 border-b border-border">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        type="button"
        role="tab"
        :aria-selected="modelValue === tab.value"
        :class="[
          '-mb-px cursor-pointer border-b-2 px-4 py-2 text-sm font-medium transition-colors',
          modelValue === tab.value
            ? 'border-primary text-foreground'
            : 'border-transparent text-muted-foreground hover:text-foreground',
        ]"
        @click="emit('update:modelValue', tab.value)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div
      v-for="tab in tabs"
      v-show="modelValue === tab.value"
      :key="tab.value"
      role="tabpanel"
      class="pt-4"
    >
      <slot :name="tab.value" />
    </div>
  </div>
</template>
