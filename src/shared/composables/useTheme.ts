import { ref, watch } from "vue";
import {
  DEFAULT_THEME_ID,
  THEMES,
  type ThemeId,
} from "@/shared/constants/themes";

const THEME_KEY = "kora-theme";
const MODE_KEY = "kora-mode";

// Lectura/escritura tolerante: el almacenamiento puede estar bloqueado (modo privado, políticas del navegador).
const readStorage = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const writeStorage = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Sin almacenamiento el tema funciona, solo no se recuerda al recargar.
  }
};

const isThemeId = (value: string | null): value is ThemeId =>
  THEMES.some((theme) => theme.id === value);

const storedTheme = readStorage(THEME_KEY);

// Estado compartido por toda la app: el selector flotante y las vistas leen el mismo tema.
const themeId = ref<ThemeId>(
  isThemeId(storedTheme) ? storedTheme : DEFAULT_THEME_ID,
);
const isDark = ref(readStorage(MODE_KEY) === "dark");

const applyToDocument = () => {
  const root = document.documentElement;
  root.dataset.theme = themeId.value;
  root.classList.toggle("dark", isDark.value);
};

watch([themeId, isDark], () => {
  applyToDocument();
  writeStorage(THEME_KEY, themeId.value);
  writeStorage(MODE_KEY, isDark.value ? "dark" : "light");
});

// Se llama una vez en main.ts, antes de montar la app, para evitar un parpadeo de tema.
export const initTheme = () => applyToDocument();

export const useTheme = () => {
  const setTheme = (id: ThemeId) => {
    themeId.value = id;
  };

  const toggleMode = () => {
    isDark.value = !isDark.value;
  };

  return {
    themes: THEMES,
    themeId,
    isDark,
    setTheme,
    toggleMode,
  };
};
