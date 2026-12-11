import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import loginRoutes from "@/modules/login/routes";
import resumenRoutes from "@/modules/resumen/routes";
import temasRoutes from "@/modules/temas/routes";

const router = createRouter({
  history: createWebHistory(),
  routes: [...loginRoutes, ...resumenRoutes, ...temasRoutes],
});

router.beforeEach((to) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth === true && !authStore.isAuthenticated) {
    return { name: "LoginView" };
  }

  return true;
});

export default router;
