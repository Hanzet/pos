// Generado desde los sistemas de diseño de Kora POS en Stitch. No editar a mano.
export type ThemeId = "terracotta" | "bosque" | "zafiro" | "negro" | "amatista";

export interface IThemeOption {
  id: ThemeId;
  name: string;
  swatch: string;
}

export const THEMES: IThemeOption[] = [
  { id: "terracotta", name: "Terracotta Register", swatch: "#FFB4A4" },
  { id: "bosque", name: "Bosque Esmeralda", swatch: "#84D7AD" },
  { id: "zafiro", name: "Zafiro Nocturno", swatch: "#B8C4FF" },
  { id: "negro", name: "Negro Sombra", swatch: "#FFFFFF" },
  { id: "amatista", name: "Amatista Real", swatch: "#D3BBFF" },
];

export const DEFAULT_THEME_ID: ThemeId = "terracotta";
