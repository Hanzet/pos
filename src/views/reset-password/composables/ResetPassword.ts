// Vue
import { reactive } from "vue";
import { useRouter } from "vue-router";

const useResetPassword = () => {
  const router = useRouter();

  // Refs - Reactive
  const form = reactive({
    email: "",
  });

  // TODO: llamar al endpoint de recuperación
  const submit = (): void => {};

  const goToLogin = () => router.push({ name: "LoginView" });

  return {
    form,
    submit,
    goToLogin,
  };
};

export default useResetPassword;
