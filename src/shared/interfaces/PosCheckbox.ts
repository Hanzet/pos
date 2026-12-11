export interface IPosCheckboxProps {
  modelValue: boolean;
  label?: string;
  inputId?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IPosCheckboxEmits {
  "update:modelValue": [value: boolean];
}
