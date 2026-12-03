export interface IBasePrimePasswordProps {
  modelValue: string;
  label?: string;
  placeholder?: string;
  icon?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IBasePrimePasswordEmits {
  "update:modelValue": [value: string];
}
