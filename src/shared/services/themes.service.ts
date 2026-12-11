import { THEME_ROLES } from "@/shared/constants/themePalettes";
import type { ITheme, ThemePalette } from "@/shared/interfaces/Theme";

// Almacenamiento local de los temas personalizados. Más adelante este módulo
// se cambia por llamadas al backend sin tocar al resto de la app.
const STORAGE_KEY = "kora-custom-themes";
const STORAGE_VERSION = 1;
const HEX_COLOR = /^#[0-9A-F]{6}$/i;

const isPalette = (value: unknown): value is ThemePalette => {
  if (typeof value !== "object" || value === null) return false;
  const palette = value as Record<string, unknown>;
  return THEME_ROLES.every(
    (role) => typeof palette[role] === "string" && HEX_COLOR.test(palette[role] as string),
  );
};

const isCustomTheme = (value: unknown): value is ITheme => {
  if (typeof value !== "object" || value === null) return false;
  const theme = value as Record<string, unknown>;
  return (
    typeof theme.id === "string" &&
    typeof theme.name === "string" &&
    isPalette(theme.light) &&
    isPalette(theme.dark)
  );
};

export const loadCustomThemes = (): ITheme[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const data = JSON.parse(raw) as { version?: number; themes?: unknown };
    if (data.version !== STORAGE_VERSION || !Array.isArray(data.themes)) return [];

    return data.themes
      .filter(isCustomTheme)
      .map((theme) => ({ ...theme, builtIn: false }));
  } catch {
    return [];
  }
};

export const saveCustomThemes = (themes: ITheme[]): void => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: STORAGE_VERSION,
        themes: themes.filter((theme) => !theme.builtIn),
      }),
    );
  } catch {
    // Sin almacenamiento los temas siguen en memoria, solo no se conservan al recargar.
  }
};
