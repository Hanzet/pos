<script setup lang="ts">
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "@lucide/vue";
import type {
  IPosTableHeaderCellProps,
  IPosTableHeaderCellEmits,
} from "../interfaces/PosTableHeaderCell";

withDefaults(defineProps<IPosTableHeaderCellProps>(), {
  sortable: false,
  sorted: false,
  order: 1,
});

const emit = defineEmits<IPosTableHeaderCellEmits>();
</script>

<template>
  <th class="h-10 border-b border-outline-variant px-3 text-left font-medium text-on-surface-variant">
    <button
      v-if="sortable"
      type="button"
      class="inline-flex cursor-pointer items-center gap-1 font-medium hover:text-on-surface"
      @click="emit('sort')"
    >
      {{ label }}
      <ArrowUpDownIcon v-if="!sorted" class="size-3.5" />
      <ArrowUpIcon v-else-if="order === 1" class="size-3.5" />
      <ArrowDownIcon v-else class="size-3.5" />
    </button>
    <span v-else>{{ label }}</span>
  </th>
</template>
