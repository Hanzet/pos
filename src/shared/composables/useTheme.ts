import { computed, ref, watch } from "vue";
import { BUILT_IN_THEMES } from "@/shared/constants/themePalettes";
import { DEFAULT_THEME_ID } from "@/shared/constants/themes";
import type { ITheme } from "@/shared/interfaces/Theme";
import { loadCustomThemes, saveCustomThemes } from "@/shared/services/themes.service";
import { buildThemeCss } from "@/shared/utils/themeCss";

const THEME_KEY = "kora-theme";
const MODE_KEY = "kora-mode";
const CUSTOM_STYLE_ID = "kora-custom-themes";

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

// Estado compartido por toda la app: el selector flotante, el módulo de temas y las vistas.
const customThemes = ref<ITheme[]>(loadCustomThemes());
const themes = computed<ITheme[]>(() => [...BUILT_IN_THEMES, ...customThemes.value]);

const themeId = ref<string>(readStorage(THEME_KEY) ?? DEFAULT_THEME_ID);
const isDark = ref(readStorage(MODE_KEY) === "dark");

const activeTheme = computed<ITheme>(
  () => themes.value.find((theme) => theme.id === themeId.value) ?? BUILT_IN_THEMES[0],
);

const syncCustomStyles = () => {
  let style = document.getElementById(CUSTOM_STYLE_ID) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = CUSTOM_STYLE_ID;
    document.head.append(style);
  }
  style.textContent = customThemes.value.map(buildThemeCss).join("\n");
};

const applyToDocument = () => {
  const root = document.documentElement;
  root.dataset.theme = activeTheme.value.id;
  root.classList.toggle("dark", isDark.value);
};

watch([themeId, isDark], () => {
  applyToDocument();
  writeStorage(THEME_KEY, themeId.value);
  writeStorage(MODE_KEY, isDark.value ? "dark" : "light");
});

watch(
  customThemes,
  () => {
    syncCustomStyles();
    saveCustomThemes(customThemes.value);
    applyToDocument();
  },
  { deep: true },
);

// Se llama una vez en main.ts, antes de montar la app, para evitar un parpadeo de tema.
export const initTheme = () => {
  syncCustomStyles();
  applyToDocument();
};

export const useTheme = () => {
  const setTheme = (id: string) => {
    themeId.value = id;
  };

  const toggleMode = () => {
    isDark.value = !isDark.value;
  };

  const getTheme = (id: string) => themes.value.find((theme) => theme.id === id);

  // Crea un tema personalizado copiando la paleta de otro tema.
  const createCustomTheme = (name: string, base: ITheme): ITheme => {
    const theme: ITheme = {
      id: `custom-${Date.now().toString(36)}`,
      name,
      builtIn: false,
      light: { ...base.light },
      dark: { ...base.dark },
    };
    customThemes.value = [...customThemes.value, theme];
    return theme;
  };

  const renameCustomTheme = (id: string, name: string) => {
    customThemes.value = customThemes.value.map((theme) =>
      theme.id === id ? { ...theme, name } : theme,
    );
  };

  const updateCustomColor = (
    id: string,
    mode: "light" | "dark",
    role: string,
    color: string,
  ) => {
    customThemes.value = customThemes.value.map((theme) =>
      theme.id === id
        ? { ...theme, [mode]: { ...theme[mode], [role]: color } }
        : theme,
    );
  };

  const removeCustomTheme = (id: string) => {
    customThemes.value = customThemes.value.filter((theme) => theme.id !== id);
    if (themeId.value === id) themeId.value = DEFAULT_THEME_ID;
  };

  return {
    themes,
    themeId,
    activeTheme,
    isDark,
    setTheme,
    toggleMode,
    getTheme,
    createCustomTheme,
    renameCustomTheme,
    updateCustomColor,
    removeCustomTheme,
  };
};
