export interface IBaseColumn {
  field: string;
  header: string;
  sortable?: boolean;
}

export interface IBaseTableProps {
  value: Record<string, unknown>[];
  columns: IBaseColumn[];
  dataKey?: string;
  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];
  stripedRows?: boolean;
  showGridlines?: boolean;
  loading?: boolean;
}
