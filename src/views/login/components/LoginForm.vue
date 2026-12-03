<template>
  <form class="flex flex-column" novalidate @submit.prevent="emit('submit')">
    <PrimeInput
      :model-value="email"
      label="Correo electrónico"
      type="email"
      placeholder="Ingrese"
      icon="pi pi-envelope"
      required
      @update:model-value="emit('update:email', $event)"
    />

    <PrimePassword
      :model-value="password"
      label="Contraseña"
      placeholder="Contraseña"
      icon="pi pi-lock"
      required
      @update:model-value="emit('update:password', $event)"
    />

    <div class="flex justify-content-end mb-3">
      <PrimeButton
        label="¿Olvidaste tu contraseña?"
        variant="link"
        size="small"
        @click="emit('forgot-password')"
      />
    </div>

    <PrimeButton
      label="Iniciar sesión"
      type="submit"
      class="w-full"
      :loading="loading"
    />
  </form>
</template>

<script setup lang="ts">
// Components
import PrimeButton from "../../../components/Button/PrimeButton.vue";
import PrimeInput from "../../../components/Inputs/PrimeInput/PrimeInput.vue";
import PrimePassword from "../../../components/Inputs/PrimePassword/PrimePassword.vue";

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
</script>
