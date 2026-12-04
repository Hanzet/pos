export interface IBaseSelectOption {
  label: string;
  value: string;
}

export interface IBaseSelectProps {
  modelValue: string;
  options: IBaseSelectOption[];
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IBaseSelectEmits {
  "update:modelValue": [value: string];
}
