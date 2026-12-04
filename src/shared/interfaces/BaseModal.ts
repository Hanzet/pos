export interface IBaseModalProps {
  visible: boolean;
  header?: string;
  width?: string;
}

export interface IBaseModalEmits {
  "update:visible": [value: boolean];
}
