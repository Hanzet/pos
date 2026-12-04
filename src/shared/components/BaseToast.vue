<script setup lang="ts">
import { Toaster } from "vue-sonner";
import type { IBaseToastProps } from "@/shared/interfaces/BaseToast";

withDefaults(defineProps<IBaseToastProps>(), {
  position: "top-center",
});
</script>

<template>
  <Toaster :position="position" rich-colors />
</template>
