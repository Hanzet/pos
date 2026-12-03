import { createRouter, createWebHistory } from "vue-router";
import authRoutes from "./auth";

const router = createRouter({
  history: createWebHistory(),
  routes: [...authRoutes],
});

export default router;
