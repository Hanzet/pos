export interface IPosTablePaginationProps {
  page: number;
  pageCount: number;
  pageSize: number;
  pageSizeOptions: number[];
}

export interface IPosTablePaginationEmits {
  "update:page": [value: number];
  "update:pageSize": [value: number];
}
