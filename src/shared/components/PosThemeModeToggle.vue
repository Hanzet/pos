<script setup lang="ts">
import { MoonIcon, SunIcon } from "@lucide/vue";
import { useTheme } from "@/shared/composables/useTheme";
import PosIconButton from "./PosIconButton.vue";

const { isDark, toggleMode } = useTheme();
</script>

<template>
  <div class="flex items-center gap-3">
    <span class="font-label text-label-md text-on-surface-variant">
      {{ isDark ? "Tema oscuro" : "Tema claro" }}
    </span>
    <PosIconButton
      :icon="isDark ? SunIcon : MoonIcon"
      :label="isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
      variant="outline"
      @click="toggleMode"
    />
  </div>
</template>
