import type { Component } from "vue";

export interface IPosButtonProps {
  label?: string;
  icon?: Component;
  variant?: "default" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "nav";
  size?: "default" | "sm" | "lg";
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  // Solo para variant="nav": marca la sección que está abierta.
  active?: boolean;
}
