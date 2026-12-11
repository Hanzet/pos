<script setup lang="ts">
import { computed } from "vue";
import { ChevronLeftIcon, ChevronRightIcon } from "@lucide/vue";
import PosIconButton from "./PosIconButton.vue";
import PosSelect from "./PosSelect.vue";
import type {
  IPosTablePaginationProps,
  IPosTablePaginationEmits,
} from "../interfaces/PosTablePagination";

const props = defineProps<IPosTablePaginationProps>();

const emit = defineEmits<IPosTablePaginationEmits>();

const sizeOptions = computed(() =>
  props.pageSizeOptions.map((size) => ({ label: String(size), value: String(size) })),
);

const onPageSizeChange = (value: string) => {
  emit("update:pageSize", Number(value));
  emit("update:page", 0);
};
</script>

<template>
  <div class="flex items-center justify-end gap-2 text-sm">
    <PosSelect
      :model-value="String(pageSize)"
      label="Filas por página"
      :options="sizeOptions"
      class="w-24"
      @update:model-value="onPageSizeChange"
    />
    <span>{{ page + 1 }} / {{ pageCount }}</span>
    <PosIconButton
      :icon="ChevronLeftIcon"
      label="Página anterior"
      variant="outline"
      size="sm"
      :disabled="page === 0"
      @click="emit('update:page', page - 1)"
    />
    <PosIconButton
      :icon="ChevronRightIcon"
      label="Página siguiente"
      variant="outline"
      size="sm"
      :disabled="page >= pageCount - 1"
      @click="emit('update:page', page + 1)"
    />
  </div>
</template>
