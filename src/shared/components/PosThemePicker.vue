<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { PaletteIcon } from "@lucide/vue";
import { useTheme } from "@/shared/composables/useTheme";
import PosColorSwatch from "./PosColorSwatch.vue";
import PosIconButton from "./PosIconButton.vue";

const { themes, themeId, setTheme } = useTheme();

const isOpen = ref(false);
const root = ref<HTMLElement | null>(null);

const onPointerDown = (event: MouseEvent) => {
  if (root.value && !root.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") isOpen.value = false;
};

onMounted(() => {
  document.addEventListener("mousedown", onPointerDown);
  document.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("mousedown", onPointerDown);
  document.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div ref="root" class="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
    <div
      v-if="isOpen"
      role="radiogroup"
      aria-label="Tema de color"
      class="flex flex-col gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest p-3 shadow-lg"
    >
      <PosColorSwatch
        v-for="theme in themes"
        :key="theme.id"
        :color="theme.dark.primary"
        :label="theme.name"
        :selected="themeId === theme.id"
        @click="setTheme(theme.id)"
      />
    </div>

    <PosIconButton
      :icon="PaletteIcon"
      label="Cambiar tema de color"
      variant="solid"
      size="lg"
      @click="isOpen = !isOpen"
    />
  </div>
</template>
