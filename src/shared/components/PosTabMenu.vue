<script setup lang="ts">
import PosTab from "./PosTab.vue";
import type {
  IPosTabMenuProps,
  IPosTabMenuEmits,
} from "../interfaces/PosTabMenu";

defineProps<IPosTabMenuProps>();

const emit = defineEmits<IPosTabMenuEmits>();
</script>

<template>
  <div>
    <div role="tablist" class="flex gap-1 border-b border-outline-variant">
      <PosTab
        v-for="tab in tabs"
        :key="tab.value"
        :label="tab.label"
        :active="modelValue === tab.value"
        @click="emit('update:modelValue', tab.value)"
      />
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
