<template>
  <nav aria-label="Navegación principal" class="flex flex-col gap-1">
    <PosButton
      v-for="item in NAV_ITEMS"
      :key="item.label"
      variant="nav"
      :active="isActive(item)"
      :aria-current="isActive(item) ? 'page' : undefined"
      @click="openItem(item)"
    >
      <span class="flex items-center gap-2.5">
        <component :is="item.icon" class="size-5" />
        {{ item.label }}
      </span>
      <span
        v-if="item.shortcut"
        class="rounded-sm bg-surface-container px-1.5 py-0.5 font-mono text-xs text-on-surface-variant"
      >
        {{ item.shortcut }}
      </span>
    </PosButton>
  </nav>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import PosButton from "@/shared/components/PosButton.vue";
import { NAV_ITEMS } from "@/shared/constants/navigation";
import type { IPosNavItem } from "@/shared/interfaces/PosNavItem";

const route = useRoute();
const router = useRouter();

const isActive = (item: IPosNavItem) =>
  item.routeName !== undefined && route.name === item.routeName;

// Solo las secciones con módulo navegan; el resto todavía no hace nada.
const openItem = (item: IPosNavItem) => {
  if (item.routeName) router.push({ name: item.routeName });
};
</script>
