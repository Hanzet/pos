export interface IRadioOption {
  label: string;
  value: string;
}

export interface IPosRadioGroupProps {
  modelValue: string;
  options: IRadioOption[];
  name: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IPosRadioGroupEmits {
  "update:modelValue": [value: string];
}
