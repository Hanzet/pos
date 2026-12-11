import type { Component } from "vue";

export interface IPosMenuItem {
  label: string;
  icon?: Component;
  command?: () => void;
}

export interface IPosMenuProps {
  model: IPosMenuItem[];
}
