import type { Component } from "vue";

export interface IPosKeypadKeyProps {
  label?: string;
  icon?: Component;
  ariaLabel?: string;
  disabled?: boolean;
  variant?: "default" | "primary";
}
