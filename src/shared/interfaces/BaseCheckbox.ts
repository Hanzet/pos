export interface IBaseCheckboxProps {
  modelValue: boolean;
  label?: string;
  inputId?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IBaseCheckboxEmits {
  "update:modelValue": [value: boolean];
}
