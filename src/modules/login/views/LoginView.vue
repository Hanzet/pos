<template>
  <div class="grid min-h-screen grid-cols-1 lg:grid-cols-12">
    <LoginBrandPanel class="lg:col-span-5" />

    <main
      class="flex flex-col justify-between gap-6 bg-surface p-gutter-lg lg:col-span-7 lg:p-gutter-xl"
    >
      <header class="flex items-center justify-end">
        <PosThemeModeToggle />
      </header>

      <section class="mx-auto flex w-full max-w-md flex-col gap-6 py-6">
        <div class="flex flex-col gap-1.5">
          <PosHeading>Iniciar sesión en caja</PosHeading>
          <p class="text-body-md text-on-surface-variant">
            Selecciona tu método de acceso para abrir el turno.
          </p>
        </div>

        <PosTabMenu v-model="authMode" :tabs="AUTH_TABS">
          <template #credentials>
            <LoginForm
              v-model:email="form.email"
              v-model:password="form.password"
              :loading="isPending"
              @submit="submit"
              @forgot-password="goToResetPassword"
            />
          </template>

          <template #pin>
            <PinLoginForm @submit="onPinSubmit" />
          </template>
        </PosTabMenu>
      </section>

      <footer
        class="flex items-center justify-between gap-4 border-t border-outline-variant pt-4 font-label text-label-md text-on-surface-variant"
      >
        <span>Kora POS · Operación segura</span>
      </footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";
import { toast } from "vue-sonner";
import { getApiErrorMessage } from "@/services/api";
import PosHeading from "@/shared/components/PosHeading.vue";
import PosTabMenu from "@/shared/components/PosTabMenu.vue";
import PosThemeModeToggle from "@/shared/components/PosThemeModeToggle.vue";
import LoginBrandPanel from "../components/LoginBrandPanel.vue";
import LoginForm from "../components/LoginForm.vue";
import PinLoginForm from "../components/PinLoginForm.vue";
import type { ILoginForm } from "../interfaces/login.interfaces";
import { login } from "../services/login.service";
import { useAuthStore } from "../stores/auth.store";

const router = useRouter();
const authStore = useAuthStore();

const AUTH_TABS = [
  { label: "Usuario y clave", value: "credentials" },
  { label: "PIN rápido", value: "pin" },
];
const authMode = ref("credentials");

const form = reactive<ILoginForm>({
  email: "",
  password: "",
});

const { mutate, isPending } = useMutation({
  mutationFn: (credentials: ILoginForm) => login(credentials),
  onSuccess: (response) => {
    authStore.setSession(response);
    toast.success("Sesión iniciada", { duration: 3000 });
    router.push({ name: "ResumenView" });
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

// El acceso por PIN todavía no tiene endpoint en el backend.
const onPinSubmit = (): void => {
  toast.info("El acceso por PIN todavía no está disponible", { duration: 4000 });
};

const goToResetPassword = () => router.push({ name: "ResetPasswordView" });
</script>
