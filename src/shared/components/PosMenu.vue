<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import PosMenuItem from "./PosMenuItem.vue";
import type { IPosMenuProps } from "../interfaces/PosMenu";

defineProps<IPosMenuProps>();

const root = ref<HTMLElement | null>(null);
const isOpen = ref(false);

const toggle = () => {
  isOpen.value = !isOpen.value;
};

const select = (command?: () => void) => {
  isOpen.value = false;
  command?.();
};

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
  <div ref="root" class="relative inline-block">
    <div @click="toggle">
      <slot />
    </div>

    <div
      v-if="isOpen"
      role="menu"
      class="absolute right-0 z-50 mt-2 min-w-40 rounded-md border border-outline-variant bg-surface-container-lowest p-1 shadow-md"
    >
      <PosMenuItem
        v-for="item in model"
        :key="item.label"
        :label="item.label"
        :icon="item.icon"
        @click="select(item.command)"
      />
    </div>
  </div>
</template>
