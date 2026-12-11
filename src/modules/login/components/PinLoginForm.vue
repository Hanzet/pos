<template>
  <div class="flex flex-col gap-gutter-md">
    <div
      class="flex flex-col items-center gap-2 rounded-md border border-outline-variant bg-surface-container-low p-gutter-md"
    >
      <span class="font-label text-label-md text-on-surface-variant">
        Ingresa tu PIN de 4 dígitos
      </span>
      <div class="flex items-center gap-4 py-2" aria-live="polite">
        <PosDot
          v-for="index in PIN_LENGTH"
          :key="index"
          :active="index <= pin.length"
        />
      </div>
    </div>

    <div class="grid grid-cols-3 gap-2">
      <PosKeypadKey
        v-for="digit in DIGITS"
        :key="digit"
        :label="String(digit)"
        @click="addDigit(digit)"
      />

      <PosKeypadKey
        :icon="DeleteIcon"
        aria-label="Borrar"
        @click="removeDigit"
      />

      <PosKeypadKey
        label="Entrar"
        variant="primary"
        :disabled="pin.length !== PIN_LENGTH"
        @click="submitPin"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { DeleteIcon } from "@lucide/vue";
import PosDot from "@/shared/components/PosDot.vue";
import PosKeypadKey from "@/shared/components/PosKeypadKey.vue";

const PIN_LENGTH = 4;
const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

const emit = defineEmits<{
  submit: [pin: string];
}>();

const pin = ref("");

const addDigit = (digit: number) => {
  if (pin.value.length < PIN_LENGTH) pin.value += String(digit);
};

const removeDigit = () => {
  pin.value = pin.value.slice(0, -1);
};

const submitPin = () => {
  if (pin.value.length === PIN_LENGTH) emit("submit", pin.value);
};
</script>
