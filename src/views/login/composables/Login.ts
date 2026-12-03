// Vue
import { reactive } from "vue";
import { useRouter } from "vue-router";

// Interfaces - Constants
import type { ILoginForm } from "../interfaces/Login";

//
import { useMutation } from "@tanstack/vue-query";
import { useToast } from "primevue/usetoast";
import { login as loginRequest } from "../services/auth";
import { getApiErrorMessage } from "../../../services/api";

const useLogin = () => {
  const toast = useToast();
  const router = useRouter();

  // Refs - Reactive
  const form = reactive<ILoginForm>({
    email: "",
    password: "",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (credentials: ILoginForm) => loginRequest(credentials),
    onSuccess: () => {
      toast.add({
        severity: "success",
        summary: "Sesión iniciada",
        life: 3000,
      });
    },
    onError: (error: unknown) => {
      toast.add({
        severity: "error",
        summary: "No se pudo iniciar sesión",
        detail: getApiErrorMessage(error),
        life: 4000,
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

  return {
    form,
    submit,
    goToResetPassword,
    isLoading: isPending,
  };
};

export default useLogin;
