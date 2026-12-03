<script setup lang="ts">
import { ref } from "vue";
import Menu from "primevue/menu";
import type { IBasePrimeMenuProps } from "../../interfaces/global/PrimeMenu";

withDefaults(defineProps<IBasePrimeMenuProps>(), {
  popup: false,
});

const menu = ref<InstanceType<typeof Menu> | null>(null);

const toggle = (event: Event) => {
  menu.value?.toggle(event);
};

defineExpose({ toggle });
</script>

<template>
  <Menu ref="menu" :model="model" :popup="popup" />
</template>
