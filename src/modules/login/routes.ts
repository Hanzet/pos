import type { RouteRecordRaw } from "vue-router";
import AuthLayout from "@/layouts/AuthLayout.vue";

const loginRoutes: RouteRecordRaw[] = [
  {
    path: "/",
    component: AuthLayout,
    meta: { requiresAuth: false },
    children: [
      {
        path: "",
        name: "LoginView",
        component: () => import("./views/LoginView.vue"),
      },
      {
        path: "reset-password",
        name: "ResetPasswordView",
        component: () => import("./views/ResetPasswordView.vue"),
      },
    ],
  },
];

export default loginRoutes;
