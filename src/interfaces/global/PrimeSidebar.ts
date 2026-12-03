export interface IBasePrimeSidebarProps {
  open: boolean;
  side?: "left" | "right";
  width?: string;
  collapsible?: "offcanvas" | "icon" | "none";
  dismissable?: boolean;
  hideOnOutsideClick?: boolean;
}

export interface IBasePrimeSidebarEmits {
  "update:open": [value: boolean];
}
