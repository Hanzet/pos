export interface IPrimeColumn {
  field: string;
  header: string;
  sortable?: boolean;
}

export interface IBasePrimeDataTableProps {
  value: Record<string, unknown>[];
  columns: IPrimeColumn[];
  dataKey?: string;
  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];
  stripedRows?: boolean;
  showGridlines?: boolean;
  loading?: boolean;
}
