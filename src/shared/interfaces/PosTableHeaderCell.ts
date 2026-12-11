export interface IPosTableHeaderCellProps {
  label: string;
  sortable?: boolean;
  sorted?: boolean;
  order?: 1 | -1;
}

export interface IPosTableHeaderCellEmits {
  sort: [];
}
