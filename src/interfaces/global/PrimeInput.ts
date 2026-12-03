export interface IBasePrimeProps {
  modelValue: string;
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number" | "tel";
  icon?: string;
  error?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
}

export interface IBasePrimeEmits {
  "update:modelValue": [value: string];
}
