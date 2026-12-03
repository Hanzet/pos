<template>
  <div
    class="flex align-items-center justify-content-center min-h-screen surface-ground p-3"
  >
    <PrimeCard class="w-full md:w-30rem">
      <template #header>
        <div class="flex justify-content-center pt-4">
          <span
            class="flex align-items-center justify-content-center w-3rem h-3rem border-round bg-primary"
          >
            <i class="pi pi-key text-2xl" />
          </span>
        </div>
      </template>

      <template #title>
        <div class="text-center">Recuperar contraseña</div>
      </template>

      <template #subtitle>
        <div class="text-center">
          Ingresa tu correo y te enviaremos un enlace para restablecerla
        </div>
      </template>

      <form class="flex flex-column" novalidate @submit.prevent="submit">
        <PrimeInput
          :model-value="form.email"
          label="Correo electrónico"
          type="email"
          placeholder="Ingrese"
          icon="pi pi-envelope"
          required
          @update:model-value="form.email = $event"
        />

        <PrimeButton label="Enviar enlace" type="submit" class="w-full mb-3" />

        <PrimeButton
          label="Volver a iniciar sesión"
          variant="link"
          size="small"
          class="w-full"
          @click="goToLogin"
        />
      </form>

      <template #footer>
        <p class="text-center text-sm m-0">© 2026 - POS</p>
      </template>
    </PrimeCard>
  </div>
</template>

<script setup lang="ts">
// Components
import PrimeCard from "../../components/Card/PrimeCard.vue";
import PrimeButton from "../../components/Button/PrimeButton.vue";
import PrimeInput from "../../components/Inputs/PrimeInput/PrimeInput.vue";

// Orchestrator
import useResetPassword from "./composables/ResetPassword";

const { form, submit, goToLogin } = useResetPassword();
</script>
