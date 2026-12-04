import type { Component } from "vue";

export interface IBaseMenuItem {
  label: string;
  icon?: Component;
  command?: () => void;
}

export interface IBaseMenuProps {
  model: IBaseMenuItem[];
}
