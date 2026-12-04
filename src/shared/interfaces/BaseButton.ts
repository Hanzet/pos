import type { Component } from "vue";

export interface IBaseButtonProps {
  label?: string;
  icon?: Component;
  variant?: "default" | "secondary" | "destructive" | "outline" | "ghost" | "link";
  size?: "default" | "sm" | "lg";
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
}
