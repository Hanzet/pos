<template>
  <div class="flex min-h-screen bg-background text-on-surface">
    <aside
      class="hidden w-60 shrink-0 flex-col justify-between gap-gutter-lg border-r border-outline-variant bg-surface-container-low p-gutter-md lg:flex"
    >
      <div class="flex flex-col gap-gutter-lg">
        <PosBrand name="Kora POS" :icon="StoreIcon" />
        <MainNav />
      </div>
      <div class="flex items-center gap-3 rounded-md border border-outline-variant bg-surface-container-lowest p-3">
        <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary-container font-label text-label-md text-on-secondary-container">
          {{ initials }}
        </span>
        <span class="truncate font-label text-label-lg text-on-surface">{{ displayName }}</span>
      </div>
    </aside>

    <PosSidebar :open="isDrawerOpen" width="15rem" @update:open="isDrawerOpen = $event">
      <div class="flex flex-col gap-gutter-lg">
        <PosBrand name="Kora POS" :icon="StoreIcon" />
        <MainNav />
      </div>
    </PosSidebar>

    <div class="flex min-w-0 flex-1 flex-col">
      <header class="flex items-center gap-3 border-b border-outline-variant bg-surface px-gutter-md py-3 lg:px-gutter-xl">
        <PosIconButton :icon="MenuIcon" label="Abrir menú" class="lg:hidden" @click="isDrawerOpen = true" />
        <PosHeading :level="1" variant="title">{{ pageTitle }}</PosHeading>

        <div class="ml-auto flex items-center gap-2">
          <PosThemeModeToggle />
          <PosButton variant="outline" label="Corte de caja" />
          <PosButton :icon="ShoppingCartIcon" label="Ir a punto de venta" />
        </div>
      </header>

      <main class="flex-1 p-gutter-md lg:p-gutter-xl">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { MenuIcon, ShoppingCartIcon, StoreIcon } from "@lucide/vue";
import PosBrand from "@/shared/components/PosBrand.vue";
import PosHeading from "@/shared/components/PosHeading.vue";
import PosButton from "@/shared/components/PosButton.vue";
import PosIconButton from "@/shared/components/PosIconButton.vue";
import PosThemeModeToggle from "@/shared/components/PosThemeModeToggle.vue";
import PosSidebar from "@/shared/components/PosSidebar.vue";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import MainNav from "./MainNav.vue";

const route = useRoute();
const authStore = useAuthStore();

const isDrawerOpen = ref(false);

// Al cambiar de módulo desde el cajón móvil, se cierra.
watch(() => route.fullPath, () => {
  isDrawerOpen.value = false;
});

const pageTitle = computed(() => String(route.meta.title ?? ""));

const displayName = computed(() => authStore.user?.fullName ?? "Usuario");

const initials = computed(() =>
  displayName.value
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join(""),
);
</script>
