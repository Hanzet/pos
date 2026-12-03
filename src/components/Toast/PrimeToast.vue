<script setup lang="ts">
import Toast from "primevue/toast";
import type { IBasePrimeToastProps } from "../../interfaces/global/PrimeToast";

withDefaults(defineProps<IBasePrimeToastProps>(), {
  position: "top-center",
  group: undefined,
});
</script>

<template>
  <Toast :position="position" :group="group" />
</template>
