export interface IRadioOption {
  label: string;
  value: string;
}

export interface IBaseRadioGroupProps {
  modelValue: string;
  options: IRadioOption[];
  name: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IBaseRadioGroupEmits {
  "update:modelValue": [value: string];
}
