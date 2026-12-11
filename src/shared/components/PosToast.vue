<script setup lang="ts">
import { Toaster } from "vue-sonner";
import type { IPosToastProps } from "@/shared/interfaces/PosToast";

withDefaults(defineProps<IPosToastProps>(), {
  position: "top-center",
});
</script>

<template>
  <Toaster :position="position" rich-colors />
</template>
