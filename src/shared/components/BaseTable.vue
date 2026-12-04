<script setup lang="ts">
import { computed, ref } from "vue";
import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@lucide/vue";
import BaseButton from "./BaseButton.vue";
import type {
  IBaseTableProps,
  IBaseColumn,
} from "@/shared/interfaces/BaseTable";

const props = withDefaults(defineProps<IBaseTableProps>(), {
  dataKey: undefined,
  paginator: false,
  rows: 10,
  rowsPerPageOptions: () => [5, 10, 20],
  stripedRows: false,
  showGridlines: false,
  loading: false,
});

const sortField = ref<string | null>(null);
const sortOrder = ref<1 | -1>(1);
const page = ref(0);
const pageSize = ref(props.rows);

const sortedRows = computed(() => {
  const field = sortField.value;
  if (!field) return props.value;

  return [...props.value].sort((a, b) => {
    const result = String(a[field] ?? "").localeCompare(
      String(b[field] ?? ""),
      undefined,
      { numeric: true },
    );
    return result * sortOrder.value;
  });
});

const pageCount = computed(() =>
  Math.max(1, Math.ceil(sortedRows.value.length / pageSize.value)),
);

const currentPage = computed(() => Math.min(page.value, pageCount.value - 1));

const visibleRows = computed(() => {
  if (!props.paginator) return sortedRows.value;

  const start = currentPage.value * pageSize.value;
  return sortedRows.value.slice(start, start + pageSize.value);
});

const toggleSort = (column: IBaseColumn) => {
  if (!column.sortable) return;

  if (sortField.value === column.field) {
    sortOrder.value = sortOrder.value === 1 ? -1 : 1;
    return;
  }

  sortField.value = column.field;
  sortOrder.value = 1;
};

const onPageSizeChange = (event: Event) => {
  pageSize.value = Number((event.target as HTMLSelectElement).value);
  page.value = 0;
};

const rowKey = (row: Record<string, unknown>, index: number) =>
  props.dataKey ? String(row[props.dataKey] ?? index) : index;

const cellClass = (base: string) =>
  [base, props.showGridlines ? "border-r border-border last:border-r-0" : ""].join(" ");
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="overflow-x-auto rounded-md border border-border">
      <table class="w-full text-sm">
        <thead class="bg-muted/50">
          <tr class="border-b border-border">
            <th
              v-for="column in columns"
              :key="column.field"
              :class="cellClass('h-10 px-3 text-left font-medium text-muted-foreground')"
            >
              <button
                v-if="column.sortable"
                type="button"
                class="inline-flex cursor-pointer items-center gap-1 font-medium hover:text-foreground"
                @click="toggleSort(column)"
              >
                {{ column.header }}
                <ArrowUpDownIcon v-if="sortField !== column.field" class="size-3.5" />
                <ArrowUpIcon v-else-if="sortOrder === 1" class="size-3.5" />
                <ArrowDownIcon v-else class="size-3.5" />
              </button>
              <span v-else>{{ column.header }}</span>
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="loading">
            <td :colspan="columns.length" class="px-3 py-6 text-center text-muted-foreground">
              Cargando...
            </td>
          </tr>
          <tr v-else-if="visibleRows.length === 0">
            <td :colspan="columns.length" class="px-3 py-6 text-center text-muted-foreground">
              Sin registros
            </td>
          </tr>
          <template v-else>
            <tr
              v-for="(row, index) in visibleRows"
              :key="rowKey(row, index)"
              :class="[
                'border-b border-border last:border-b-0',
                stripedRows && index % 2 === 1 ? 'bg-muted/50' : '',
              ]"
            >
              <td
                v-for="column in columns"
                :key="column.field"
                :class="cellClass('px-3 py-2')"
              >
                {{ row[column.field] }}
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <div v-if="paginator" class="flex items-center justify-end gap-2 text-sm">
      <span>Filas por página</span>
      <select
        :value="pageSize"
        class="h-8 rounded-md border border-input bg-transparent px-2"
        @change="onPageSizeChange"
      >
        <option v-for="option in rowsPerPageOptions" :key="option" :value="option">
          {{ option }}
        </option>
      </select>
      <span>{{ currentPage + 1 }} / {{ pageCount }}</span>
      <BaseButton
        variant="outline"
        size="sm"
        aria-label="Página anterior"
        :icon="ChevronLeftIcon"
        :disabled="currentPage === 0"
        @click="page = currentPage - 1"
      />
      <BaseButton
        variant="outline"
        size="sm"
        aria-label="Página siguiente"
        :icon="ChevronRightIcon"
        :disabled="currentPage >= pageCount - 1"
        @click="page = currentPage + 1"
      />
    </div>
  </div>
</template>
