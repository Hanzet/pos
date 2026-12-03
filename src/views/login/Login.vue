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
            <i class="pi pi-shield text-2xl" />
          </span>
        </div>
      </template>

      <template #title>
        <div class="text-center">Bienvenido</div>
      </template>

      <template #subtitle>
        <div class="text-center">Ingresa tus credenciales para continuar</div>
      </template>

      <LoginForm
        v-model:email="form.email"
        v-model:password="form.password"
        :loading="isLoading"
        @submit="submit"
        @forgot-password="goToResetPassword"
      />

      <template #footer>
        <p class="text-center text-sm m-0">© 2026 - POS</p>
      </template>
    </PrimeCard>
  </div>
</template>

<script setup lang="ts">
// Components
import LoginForm from "./components/LoginForm.vue";
import PrimeCard from "../../components/Card/PrimeCard.vue";

// Orchestrator
import useLogin from "./composables/Login";

const { form, isLoading, submit, goToResetPassword } = useLogin();
</script>
