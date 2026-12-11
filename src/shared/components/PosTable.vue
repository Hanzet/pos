<script setup lang="ts">
import { computed, ref } from "vue";
import PosTableHeaderCell from "./PosTableHeaderCell.vue";
import PosTablePagination from "./PosTablePagination.vue";
import type {
  IPosTableProps,
  IPosColumn,
} from "../interfaces/PosTable";

const props = withDefaults(defineProps<IPosTableProps>(), {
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

const toggleSort = (column: IPosColumn) => {
  if (!column.sortable) return;

  if (sortField.value === column.field) {
    sortOrder.value = sortOrder.value === 1 ? -1 : 1;
    return;
  }

  sortField.value = column.field;
  sortOrder.value = 1;
};

const rowKey = (row: Record<string, unknown>, index: number) =>
  props.dataKey ? String(row[props.dataKey] ?? index) : index;

const cellClass = computed(() =>
  props.showGridlines ? "border-r border-outline-variant last:border-r-0" : "",
);
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="overflow-x-auto rounded-md border border-outline-variant">
      <table class="w-full text-sm">
        <thead class="bg-surface-container-low">
          <tr>
            <PosTableHeaderCell
              v-for="column in columns"
              :key="column.field"
              :label="column.header"
              :sortable="column.sortable"
              :sorted="sortField === column.field"
              :order="sortOrder"
              :class="cellClass"
              @sort="toggleSort(column)"
            />
          </tr>
        </thead>

        <tbody>
          <tr v-if="loading">
            <td :colspan="columns.length" class="px-3 py-6 text-center text-on-surface-variant">
              Cargando...
            </td>
          </tr>
          <tr v-else-if="visibleRows.length === 0">
            <td :colspan="columns.length" class="px-3 py-6 text-center text-on-surface-variant">
              Sin registros
            </td>
          </tr>
          <template v-else>
            <tr
              v-for="(row, index) in visibleRows"
              :key="rowKey(row, index)"
              :class="[
                'border-b border-outline-variant last:border-b-0',
                stripedRows && index % 2 === 1 ? 'bg-surface-container-low' : '',
              ]"
            >
              <td
                v-for="column in columns"
                :key="column.field"
                :class="['px-3 py-2', cellClass]"
              >
                {{ row[column.field] }}
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <PosTablePagination
      v-if="paginator"
      v-model:page="page"
      v-model:page-size="pageSize"
      :page-count="pageCount"
      :page-size-options="rowsPerPageOptions"
    />
  </div>
</template>
