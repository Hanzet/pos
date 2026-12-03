export interface IBasePrimeModalProps {
  visible: boolean;
  header?: string;
  modal?: boolean;
  closable?: boolean;
  maximizable?: boolean;
  draggable?: boolean;
  width?: string;
}

export interface IBasePrimeModalEmits {
  "update:visible": [value: boolean];
}
