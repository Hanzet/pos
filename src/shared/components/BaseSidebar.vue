<script setup lang="ts">
import { onBeforeUnmount, onMounted } from "vue";
import type {
  IBaseSidebarProps,
  IBaseSidebarEmits,
} from "@/shared/interfaces/BaseSidebar";

const props = withDefaults(defineProps<IBaseSidebarProps>(), {
  side: "left",
  width: "18rem",
});

const emit = defineEmits<IBaseSidebarEmits>();

const close = () => emit("update:open", false);

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape" && props.open) close();
};

onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-40 bg-black/50"
      aria-hidden="true"
      @click="close"
    />
    <aside
      :aria-hidden="!open"
      :class="[
        'fixed inset-y-0 z-50 flex flex-col gap-3 overflow-y-auto border-border bg-background p-4 shadow-lg transition-transform duration-200',
        side === 'left' ? 'left-0 border-r' : 'right-0 border-l',
        open
          ? 'translate-x-0'
          : side === 'left'
            ? '-translate-x-full'
            : 'translate-x-full',
      ]"
      :style="{ width, maxWidth: '100%' }"
    >
      <slot />
    </aside>
  </Teleport>
</template>
