<template>
  <PosCard title="Editar tema" class="text-left">
    <div class="flex flex-col gap-4">
      <PosInput
        :model-value="theme.name"
        label="Nombre"
        @update:model-value="emit('rename', $event)"
      />

      <PosTabMenu v-model="mode" :tabs="MODE_TABS" />

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <PosColorField
          v-for="role in THEME_ROLES"
          :key="role"
          :label="roleLabel(role)"
          :model-value="theme[mode][role] ?? '#000000'"
          @update:model-value="emit('color', mode, role, $event)"
        />
      </div>

      <div class="flex justify-end">
        <PosButton variant="outline" label="Cerrar editor" @click="emit('close')" />
      </div>
    </div>
  </PosCard>
</template>

<script setup lang="ts">
import { ref } from "vue";
import PosButton from "@/shared/components/PosButton.vue";
import PosCard from "@/shared/components/PosCard.vue";
import PosColorField from "@/shared/components/PosColorField.vue";
import PosInput from "@/shared/components/PosInput.vue";
import PosTabMenu from "@/shared/components/PosTabMenu.vue";
import { THEME_ROLES } from "@/shared/constants/themePalettes";
import type { ITemaEditorEmits, ITemaEditorProps } from "../interfaces/temas.interfaces";

defineProps<ITemaEditorProps>();

const emit = defineEmits<ITemaEditorEmits>();

const MODE_TABS = [
  { label: "Claro", value: "light" },
  { label: "Oscuro", value: "dark" },
];

const mode = ref<"light" | "dark">("light");

// "surface-container-high" → "Surface container high"
const roleLabel = (role: string) => {
  const text = role.replace(/-/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
};
</script>
