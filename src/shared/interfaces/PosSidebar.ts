export interface IPosSidebarProps {
  open: boolean;
  side?: "left" | "right";
  width?: string;
}

export interface IPosSidebarEmits {
  "update:open": [value: boolean];
}
