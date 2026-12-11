<template>
  <form class="flex flex-col gap-gutter-md" novalidate @submit.prevent="emit('submit')">
    <PosInput
      :model-value="email"
      label="Correo o usuario"
      type="email"
      placeholder="cajero@korapos.mx"
      :icon="UserIcon"
      required
      @update:model-value="emit('update:email', $event)"
    />

    <PosPassword
      :model-value="password"
      label="Contraseña"
      placeholder="Ingresa tu contraseña"
      :icon="LockIcon"
      required
      @update:model-value="emit('update:password', $event)"
    />

    <div class="flex justify-end -mt-2">
      <PosButton
        type="button"
        label="¿Olvidaste tu clave?"
        variant="link"
        size="sm"
        @click="emit('forgot-password')"
      />
    </div>

    <div class="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
      <PosSelect
        v-model="branch"
        label="Sucursal"
        :options="BRANCHES"
      />
      <PosSelect
        v-model="cashDesk"
        label="Caja asignada"
        :options="CASH_DESKS"
      />
    </div>

    <PosButton
      type="submit"
      label="Iniciar turno"
      :icon="LogInIcon"
      size="lg"
      class="mt-2 w-full"
      :loading="loading"
    />
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { LockIcon, LogInIcon, UserIcon } from "@lucide/vue";
import PosButton from "@/shared/components/PosButton.vue";
import PosInput from "@/shared/components/PosInput.vue";
import PosPassword from "@/shared/components/PosPassword.vue";
import PosSelect from "@/shared/components/PosSelect.vue";

defineProps<{
  email: string;
  password: string;
  loading: boolean;
}>();

const emit = defineEmits<{
  "update:email": [value: string];
  "update:password": [value: string];
  submit: [];
  "forgot-password": [];
}>();

// Sucursal y caja se muestran según el diseño, pero el backend de login
// todavía solo recibe correo y contraseña.
const BRANCHES = [
  { label: "Centro — Matriz", value: "centro" },
  { label: "Norte — Galerías", value: "norte" },
  { label: "Sur — Coyoacán", value: "sur" },
];

const CASH_DESKS = [
  { label: "Caja 01 — Principal", value: "caja-01" },
  { label: "Caja 02 — Rápida", value: "caja-02" },
  { label: "Modo Gerencia", value: "gerencia" },
];

const branch = ref(BRANCHES[0].value);
const cashDesk = ref(CASH_DESKS[0].value);
</script>
