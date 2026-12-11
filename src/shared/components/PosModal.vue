<script setup lang="ts">
import { onBeforeUnmount, onMounted } from "vue";
import PosHeading from "./PosHeading.vue";
import type {
  IPosModalProps,
  IPosModalEmits,
} from "@/shared/interfaces/PosModal";

withDefaults(defineProps<IPosModalProps>(), {
  header: undefined,
  width: "30rem",
});

const emit = defineEmits<IPosModalEmits>();

const close = () => emit("update:visible", false);

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") close();
};

onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<template>
  <Teleport to="body">
    <div
      v-if="visible"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click.self="close"
    >
      <div
        role="dialog"
        aria-modal="true"
        :aria-label="header"
        class="max-w-full rounded-lg border border-border bg-background p-6 text-sm shadow-lg"
        :style="{ width }"
      >
        <PosHeading v-if="header" :level="2" variant="title" class="mb-4">{{ header }}</PosHeading>

        <div class="flex flex-col gap-3">
          <slot />
        </div>

        <div v-if="$slots.footer" class="mt-6 flex justify-end gap-2">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
