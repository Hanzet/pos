<template>
  <PosCard :title="theme.name" :subtitle="theme.builtIn ? 'Predeterminado' : 'Personalizado'" class="text-left">
    <div class="flex flex-col gap-4">
      <div class="flex items-center gap-1.5">
        <span
          v-for="role in PREVIEW_ROLES"
          :key="role"
          class="size-6 rounded-full border border-outline-variant"
          :style="{ backgroundColor: theme.dark[role] }"
        />
        <span v-if="active" class="ml-auto font-label text-label-md text-primary">Activo</span>
      </div>

      <div class="flex flex-wrap gap-2">
        <PosButton v-if="!active" label="Activar" size="sm" @click="emit('activate')" />
        <PosButton variant="outline" label="Duplicar" size="sm" @click="emit('duplicate')" />
        <template v-if="!theme.builtIn">
          <PosButton variant="outline" label="Editar" size="sm" @click="emit('edit')" />
          <PosButton variant="destructive" label="Eliminar" size="sm" @click="emit('remove')" />
        </template>
      </div>
    </div>
  </PosCard>
</template>

<script setup lang="ts">
import PosButton from "@/shared/components/PosButton.vue";
import PosCard from "@/shared/components/PosCard.vue";
import type { ITemaCardEmits, ITemaCardProps } from "../interfaces/temas.interfaces";

withDefaults(defineProps<ITemaCardProps>(), {
  active: false,
});

const emit = defineEmits<ITemaCardEmits>();

const PREVIEW_ROLES = ["primary", "secondary", "tertiary", "surface-container", "error"] as const;
</script>
