<template>
  <nav aria-label="Navegación principal" class="flex flex-col gap-1">
    <button
      v-for="item in NAV_ITEMS"
      :key="item.label"
      type="button"
      :aria-current="isActive(item) ? 'page' : undefined"
      :class="[
        'flex min-h-[40px] cursor-pointer items-center justify-between gap-2 rounded border px-3 py-2.5 text-left text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
        isActive(item)
          ? 'border-outline-variant bg-surface-container-lowest text-primary'
          : 'border-transparent text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
      ]"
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
    </button>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { NAV_ITEMS } from "@/shared/constants/navigation";
import type { IPosNavItem } from "@/shared/interfaces/PosNavItem";

const route = useRoute();

const isActive = (item: IPosNavItem) =>
  item.routeName !== undefined && route.name === item.routeName;
</script>
