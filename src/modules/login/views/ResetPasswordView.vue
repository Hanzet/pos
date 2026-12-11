<template>
  <div class="flex min-h-screen items-center justify-center bg-muted p-3">
    <PosCard
      class="w-full md:w-[30rem]"
      title="Recuperar contraseña"
      subtitle="Ingresa tu correo y te enviaremos un enlace para restablecerla"
    >
      <template #header>
        <div class="flex justify-center pt-4">
          <span
            class="flex size-12 items-center justify-center rounded-md bg-primary text-on-primary"
          >
            <KeyRoundIcon class="size-6" />
          </span>
        </div>
      </template>

      <form class="flex flex-col" novalidate @submit.prevent="submit">
        <PosInput
          :model-value="form.email"
          label="Correo electrónico"
          type="email"
          placeholder="Ingrese"
          :icon="MailIcon"
          required
          @update:model-value="form.email = $event"
        />

        <PosButton type="submit" label="Enviar enlace" class="mb-3 w-full" />

        <PosButton
          type="button"
          label="Volver a iniciar sesión"
          variant="link"
          size="sm"
          class="w-full"
          @click="goToLogin"
        />
      </form>

      <template #footer>
        <p class="m-0 w-full text-center text-sm">© 2026 - POS</p>
      </template>
    </PosCard>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { KeyRoundIcon, MailIcon } from "@lucide/vue";
import PosButton from "@/shared/components/PosButton.vue";
import PosCard from "@/shared/components/PosCard.vue";
import PosInput from "@/shared/components/PosInput.vue";

const router = useRouter();

const form = reactive({
  email: "",
});

// TODO: llamar al endpoint de recuperación
const submit = (): void => {};

const goToLogin = () => router.push({ name: "LoginView" });
</script>
