import type { ITheme, ThemePalette } from "@/shared/interfaces/Theme";

const paletteToDeclarations = (palette: ThemePalette): string =>
  Object.entries(palette)
    .map(([role, color]) => `  --${role}: ${color};`)
    .join("\n");

// Convierte un tema personalizado en las mismas reglas que usan los temas oficiales de themes.css.
export const buildThemeCss = (theme: ITheme): string =>
  [
    `:root[data-theme="${theme.id}"] {`,
    paletteToDeclarations(theme.light),
    "}",
    `:root[data-theme="${theme.id}"].dark {`,
    paletteToDeclarations(theme.dark),
    "}",
  ].join("\n");
