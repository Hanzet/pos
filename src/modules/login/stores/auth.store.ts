import { computed, ref } from "vue";
import { defineStore } from "pinia";
import type {
  IAuthUser,
  ILoginResponse,
} from "../interfaces/login.interfaces";

export const useAuthStore = defineStore("auth", () => {
  const accessToken = ref<string | null>(null);
  const refreshToken = ref<string | null>(null);
  const user = ref<IAuthUser | null>(null);

  const isAuthenticated = computed(() => accessToken.value !== null);

  const setSession = (session: ILoginResponse) => {
    accessToken.value = session.accessToken;
    refreshToken.value = session.refreshToken;
    user.value = session.user;
  };

  return {
    accessToken,
    refreshToken,
    user,
    isAuthenticated,
    setSession,
  };
});
