<template>
  <section class="flex flex-col gap-gutter-lg">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <p class="max-w-prose text-body-md text-on-surface-variant">
        Los temas personalizados se guardan en este navegador.
      </p>
      <PosButton :icon="PlusIcon" label="Nuevo tema" @click="createFromActive" />
    </div>

    <div class="grid gap-gutter-md sm:grid-cols-2 xl:grid-cols-3">
      <TemaCard
        v-for="theme in themes"
        :key="theme.id"
        :theme="theme"
        :active="theme.id === themeId"
        @activate="setTheme(theme.id)"
        @duplicate="duplicate(theme)"
        @edit="editingId = theme.id"
        @remove="deleteTarget = theme"
      />
    </div>

    <TemaEditor
      v-if="editingTheme"
      :theme="editingTheme"
      @rename="renameCustomTheme(editingTheme.id, $event)"
      @color="(mode, role, color) => updateCustomColor(editingTheme!.id, mode, role, color)"
      @close="editingId = null"
    />

    <PosModal
      :visible="deleteTarget !== null"
      header="Eliminar tema"
      @update:visible="(open) => { if (!open) deleteTarget = null }"
    >
      <p class="text-body-md">
        ¿Eliminar el tema "{{ deleteTarget?.name }}"? Esta acción no se puede deshacer.
      </p>
      <template #footer>
        <PosButton variant="outline" label="Cancelar" @click="deleteTarget = null" />
        <PosButton variant="destructive" label="Eliminar" @click="confirmDelete" />
      </template>
    </PosModal>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { PlusIcon } from "@lucide/vue";
import PosButton from "@/shared/components/PosButton.vue";
import PosModal from "@/shared/components/PosModal.vue";
import { useTheme } from "@/shared/composables/useTheme";
import type { ITheme } from "@/shared/interfaces/Theme";
import TemaCard from "../components/TemaCard.vue";
import TemaEditor from "../components/TemaEditor.vue";

const {
  themes,
  themeId,
  activeTheme,
  setTheme,
  getTheme,
  createCustomTheme,
  renameCustomTheme,
  updateCustomColor,
  removeCustomTheme,
} = useTheme();

const editingId = ref<string | null>(null);
const editingTheme = computed(() => (editingId.value ? getTheme(editingId.value) : undefined));

const deleteTarget = ref<ITheme | null>(null);

const duplicate = (base: ITheme) => {
  createCustomTheme(`${base.name} (copia)`, base);
};

const createFromActive = () => {
  const theme = createCustomTheme("Tema personalizado", activeTheme.value);
  editingId.value = theme.id;
};

const confirmDelete = () => {
  if (!deleteTarget.value) return;
  const id = deleteTarget.value.id;
  removeCustomTheme(id);
  if (editingId.value === id) editingId.value = null;
  deleteTarget.value = null;
};
</script>
