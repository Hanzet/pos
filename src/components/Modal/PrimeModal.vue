<script setup lang="ts">
import Dialog from "primevue/dialog";
import type {
  IBasePrimeModalProps,
  IBasePrimeModalEmits,
} from "../../interfaces/global/PrimeModal";

withDefaults(defineProps<IBasePrimeModalProps>(), {
  header: undefined,
  modal: true,
  closable: true,
  maximizable: false,
  draggable: false,
  width: "30rem",
});

const emit = defineEmits<IBasePrimeModalEmits>();
</script>

<template>
  <Dialog
    :visible="visible"
    :header="header"
    :modal="modal"
    :closable="closable"
    :maximizable="maximizable"
    :draggable="draggable"
    :style="{ width }"
    @update:visible="emit('update:visible', $event)"
  >
    <div class="flex flex-column gap-3">
      <slot />
    </div>
    <template v-if="$slots.footer" #footer>
      <div class="flex justify-content-end gap-2">
        <slot name="footer" />
      </div>
    </template>
  </Dialog>
</template>
