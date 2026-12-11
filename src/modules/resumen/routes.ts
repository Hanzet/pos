import type { RouteRecordRaw } from "vue-router";
import MainLayout from "@/layouts/MainLayout.vue";

const resumenRoutes: RouteRecordRaw[] = [
  {
    path: "/resumen",
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        name: "ResumenView",
        component: () => import("./views/ResumenView.vue"),
        meta: { title: "Resumen" },
      },
    ],
  },
];

export default resumenRoutes;
