export interface IPosModalProps {
  visible: boolean;
  header?: string;
  width?: string;
}

export interface IPosModalEmits {
  "update:visible": [value: boolean];
}
