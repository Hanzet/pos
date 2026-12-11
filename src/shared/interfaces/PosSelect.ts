export interface IPosSelectOption {
  label: string;
  value: string;
}

export interface IPosSelectProps {
  modelValue: string;
  options: IPosSelectOption[];
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IPosSelectEmits {
  "update:modelValue": [value: string];
}
