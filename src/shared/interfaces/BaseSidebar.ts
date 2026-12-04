export interface IBaseSidebarProps {
  open: boolean;
  side?: "left" | "right";
  width?: string;
}

export interface IBaseSidebarEmits {
  "update:open": [value: boolean];
}
