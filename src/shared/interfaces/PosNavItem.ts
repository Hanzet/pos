import type { Component } from "vue";

export interface IPosNavItem {
  label: string;
  icon: Component;
  shortcut?: string;
  // Ruta del módulo; sirve para marcar la sección activa.
  routeName?: string;
}
