export interface IPosTab {
  label: string;
  value: string;
}

export interface IPosTabMenuProps {
  tabs: IPosTab[];
  modelValue: string;
}

export interface IPosTabMenuEmits {
  "update:modelValue": [value: string];
}
