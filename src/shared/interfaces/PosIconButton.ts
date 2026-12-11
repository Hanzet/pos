import type { Component } from "vue";

export interface IPosIconButtonProps {
  icon: Component;
  label: string;
  variant?: "ghost" | "outline" | "solid";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}
