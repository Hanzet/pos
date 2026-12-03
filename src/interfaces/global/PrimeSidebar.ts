export interface IBasePrimeSidebarProps {
  open: boolean;
  side?: "left" | "right" | "top" | "bottom";
  width?: string;
  collapsible?: boolean;
  dismissable?: boolean;
  hideOnOutsideClick?: boolean;
}

export interface IBasePrimeSidebarEmits {
  "update:open": [value: boolean];
}
