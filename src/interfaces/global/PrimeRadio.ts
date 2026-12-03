export interface IRadioOption {
  label: string;
  value: unknown;
}

export interface IBasePrimeRadioGroupProps {
  modelValue: unknown;
  options: IRadioOption[];
  name: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IBasePrimeRadioGroupEmits {
  "update:modelValue": [value: unknown];
}
