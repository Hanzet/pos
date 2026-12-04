import type { Component } from "vue";

export interface IBaseInputProps {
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

export interface IBaseInputEmits {
  "update:modelValue": [value: string];
}
