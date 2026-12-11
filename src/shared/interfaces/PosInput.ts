import type { Component } from "vue";

export interface IPosInputProps {
  modelValue: string;
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number" | "tel";
  icon?: Component;
  error?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
}

export interface IPosInputEmits {
  "update:modelValue": [value: string];
}
