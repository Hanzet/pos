<script setup lang="ts">
import Sidebar from "primevue/sidebar";
import type {
  IBasePrimeSidebarProps,
  IBasePrimeSidebarEmits,
} from "../../interfaces/global/PrimeSidebar";

withDefaults(defineProps<IBasePrimeSidebarProps>(), {
  side: "left",
  width: undefined,
  collapsible: "none",
  dismissable: true,
  hideOnOutsideClick: true,
});

const emit = defineEmits<IBasePrimeSidebarEmits>();
</script>

<template>
  <Sidebar
    :open="open"
    :side="side"
    :width="width"
    :collapsible="collapsible"
    :dismissable="dismissable"
    :hide-on-outside-click="hideOnOutsideClick"
    @update:open="emit('update:open', $event)"
  >
    <div class="flex flex-column gap-3">
      <slot />
    </div>
  </Sidebar>
</template>
