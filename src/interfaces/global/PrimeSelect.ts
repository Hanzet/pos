export interface IBasePrimeSelectProps {
  modelValue: unknown;
  options: unknown[];
  optionLabel?: string;
  optionValue?: string;
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IBasePrimeSelectEmits {
  "update:modelValue": [value: unknown];
}
