export type ThemePalette = Record<string, string>;

export interface ITheme {
  id: string;
  name: string;
  builtIn: boolean;
  light: ThemePalette;
  dark: ThemePalette;
}
