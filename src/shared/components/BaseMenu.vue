<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import type { IBaseMenuProps } from "@/shared/interfaces/BaseMenu";

defineProps<IBaseMenuProps>();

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
      class="absolute right-0 z-50 mt-2 min-w-40 rounded-md border border-border bg-background p-1 shadow-md"
    >
      <button
        v-for="item in model"
        :key="item.label"
        type="button"
        role="menuitem"
        class="flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-muted"
        @click="select(item.command)"
      >
        <component :is="item.icon" v-if="item.icon" class="size-4" />
        {{ item.label }}
      </button>
    </div>
  </div>
</template>
