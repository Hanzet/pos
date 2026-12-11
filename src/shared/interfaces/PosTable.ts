export interface IPosColumn {
  field: string;
  header: string;
  sortable?: boolean;
}

export interface IPosTableProps {
  value: Record<string, unknown>[];
  columns: IPosColumn[];
  dataKey?: string;
  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];
  stripedRows?: boolean;
  showGridlines?: boolean;
  loading?: boolean;
}
