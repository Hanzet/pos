import type { ITheme } from "@/shared/interfaces/Theme";

export interface ITemaCardProps {
  theme: ITheme;
  active?: boolean;
}

export interface ITemaCardEmits {
  activate: [];
  duplicate: [];
  edit: [];
  remove: [];
}

export interface ITemaEditorProps {
  theme: ITheme;
}

export interface ITemaEditorEmits {
  rename: [name: string];
  color: [mode: "light" | "dark", role: string, color: string];
  close: [];
}
