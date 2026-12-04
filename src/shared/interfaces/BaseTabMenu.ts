export interface IBaseTab {
  label: string;
  value: string;
}

export interface IBaseTabMenuProps {
  tabs: IBaseTab[];
  modelValue: string;
}

export interface IBaseTabMenuEmits {
  "update:modelValue": [value: string];
}
