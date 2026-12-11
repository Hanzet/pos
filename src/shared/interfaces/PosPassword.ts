import type { Component } from "vue";

export interface IPosPasswordProps {
  modelValue: string;
  label?: string;
  placeholder?: string;
  icon?: Component;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IPosPasswordEmits {
  "update:modelValue": [value: string];
}
