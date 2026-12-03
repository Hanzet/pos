import type { RouteRecordRaw } from "vue-router";

const authRoutes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "LoginView",
    component: () => import("../views/login/Login.vue"),
    meta: { requiresAuth: false },
  },
  {
    path: "/reset-password",
    name: "ResetPasswordView",
    component: () => import("../views/reset-password/ResetForm.vue"),
    meta: { requiresAuth: false },
  },
];

export default authRoutes;
