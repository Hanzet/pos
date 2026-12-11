import type { RouteRecordRaw } from "vue-router";
import MainLayout from "@/layouts/MainLayout.vue";

const temasRoutes: RouteRecordRaw[] = [
  {
    path: "/temas",
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        name: "TemasView",
        component: () => import("./views/TemasView.vue"),
        meta: { title: "Temas" },
      },
    ],
  },
];

export default temasRoutes;
