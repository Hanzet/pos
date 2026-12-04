<template>
  <BaseCard
    class="w-full md:w-[30rem]"
    title="Bienvenido"
    subtitle="Ingresa tus credenciales para continuar"
  >
    <template #header>
      <div class="flex justify-center pt-4">
        <span
          class="flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground"
        >
          <ShieldIcon class="size-6" />
        </span>
      </div>
    </template>

    <LoginForm
      v-model:email="form.email"
      v-model:password="form.password"
      :loading="isPending"
      @submit="submit"
      @forgot-password="goToResetPassword"
    />

    <template #footer>
      <p class="m-0 w-full text-center text-sm">© 2026 - POS</p>
    </template>
  </BaseCard>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";
import { toast } from "vue-sonner";

// Icons
import { ShieldIcon } from "@lucide/vue";

// Shared
import BaseCard from "@/shared/components/BaseCard.vue";
import { getApiErrorMessage } from "@/services/api";

// Module
import LoginForm from "../components/LoginForm.vue";
import type { ILoginForm } from "../interfaces/login.interfaces";
import { login } from "../services/login.service";
import { useAuthStore } from "../stores/auth.store";

const router = useRouter();
const authStore = useAuthStore();

const form = reactive<ILoginForm>({
  email: "",
  password: "",
});

const { mutate, isPending } = useMutation({
  mutationFn: (credentials: ILoginForm) => login(credentials),
  onSuccess: (response) => {
    authStore.setSession(response);
    toast.success("Sesión iniciada", { duration: 3000 });
  },
  onError: (error: unknown) => {
    toast.error("No se pudo iniciar sesión", {
      description: getApiErrorMessage(error),
      duration: 4000,
    });
  },
});

// Las validaciones de los campos están en LoginForm; los mensajes del back llegan al toast.
const submit = (): void => {
  mutate({
    email: form.email.trim(),
    password: form.password,
  });
};

const goToResetPassword = () => router.push({ name: "ResetPasswordView" });
</script>
