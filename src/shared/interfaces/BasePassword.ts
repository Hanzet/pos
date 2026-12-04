import type { Component } from "vue";

export interface IBasePasswordProps {
  modelValue: string;
  label?: string;
  placeholder?: string;
  icon?: Component;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export interface IBasePasswordEmits {
  "update:modelValue": [value: string];
}
