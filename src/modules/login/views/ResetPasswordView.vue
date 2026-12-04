<template>
  <BaseCard
    class="w-full md:w-[30rem]"
    title="Recuperar contraseña"
    subtitle="Ingresa tu correo y te enviaremos un enlace para restablecerla"
  >
    <template #header>
      <div class="flex justify-center pt-4">
        <span
          class="flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground"
        >
          <KeyRoundIcon class="size-6" />
        </span>
      </div>
    </template>

    <form class="flex flex-col" novalidate @submit.prevent="submit">
      <BaseInput
        :model-value="form.email"
        label="Correo electrónico"
        type="email"
        placeholder="Ingrese"
        :icon="MailIcon"
        required
        @update:model-value="form.email = $event"
      />

      <BaseButton type="submit" label="Enviar enlace" class="mb-3 w-full" />

      <BaseButton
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
  </BaseCard>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRouter } from "vue-router";

// Icons
import { KeyRoundIcon, MailIcon } from "@lucide/vue";

// Shared components
import BaseButton from "@/shared/components/BaseButton.vue";
import BaseCard from "@/shared/components/BaseCard.vue";
import BaseInput from "@/shared/components/BaseInput.vue";

const router = useRouter();

const form = reactive({
  email: "",
});

// TODO: llamar al endpoint de recuperación
const submit = (): void => {};

const goToLogin = () => router.push({ name: "LoginView" });
</script>
