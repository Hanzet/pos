<script setup lang="ts">
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import type { IBasePrimeDataTableProps } from "../../interfaces/global/PrimeDataTable";

withDefaults(defineProps<IBasePrimeDataTableProps>(), {
  dataKey: undefined,
  paginator: false,
  rows: 10,
  rowsPerPageOptions: () => [5, 10, 20],
  stripedRows: false,
  showGridlines: false,
  loading: false,
});
</script>

<template>
  <DataTable
    :value="value"
    :data-key="dataKey"
    :paginator="paginator"
    :rows="rows"
    :rows-per-page-options="rowsPerPageOptions"
    :striped-rows="stripedRows"
    :show-gridlines="showGridlines"
    :loading="loading"
  >
    <Column
      v-for="column in columns"
      :key="column.field"
      :field="column.field"
      :header="column.header"
      :sortable="column.sortable"
    />
  </DataTable>
</template>
