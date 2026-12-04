<template>
  <form class="flex flex-col" novalidate @submit.prevent="emit('submit')">
    <BaseInput
      :model-value="email"
      label="Correo electrónico"
      type="email"
      placeholder="Ingrese"
      :icon="MailIcon"
      required
      @update:model-value="emit('update:email', $event)"
    />

    <BasePassword
      :model-value="password"
      label="Contraseña"
      placeholder="Contraseña"
      :icon="LockIcon"
      required
      @update:model-value="emit('update:password', $event)"
    />

    <div class="mb-3 flex justify-end">
      <BaseButton
        type="button"
        label="¿Olvidaste tu contraseña?"
        variant="link"
        size="sm"
        @click="emit('forgot-password')"
      />
    </div>

    <BaseButton
      type="submit"
      label="Iniciar sesión"
      class="w-full"
      :loading="loading"
    />
  </form>
</template>

<script setup lang="ts">
// Icons
import { LockIcon, MailIcon } from "@lucide/vue";

// Shared components
import BaseButton from "@/shared/components/BaseButton.vue";
import BaseInput from "@/shared/components/BaseInput.vue";
import BasePassword from "@/shared/components/BasePassword.vue";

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
