export interface IBasePrimeCheckboxProps {
  modelValue: boolean;
  label?: string;
  inputId?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IBasePrimeCheckboxEmits {
  "update:modelValue": [value: boolean];
}
