<template>
  <aside
    class="flex flex-col justify-between gap-8 border-b border-outline-variant bg-surface-container-low p-gutter-lg lg:border-r lg:border-b-0 lg:p-gutter-xl"
  >
    <div class="flex flex-col gap-gutter-lg">
      <PosBrand name="Kora POS" subtitle="Punto de venta multi-sucursal" :icon="StoreIcon" />

      <div class="flex flex-col gap-3 pt-4">
        <PosHeading :level="1" variant="display">
          Control ágil para tu mostrador
        </PosHeading>
        <p class="max-w-prose text-body-lg text-pretty text-on-surface-variant">
          Inicia turno con tu PIN de cajero o credenciales administrativas para
          cobrar, consultar inventario y cerrar caja sin demoras.
        </p>
      </div>
    </div>

    <p class="font-label text-label-md text-on-surface-variant">
      Kora POS · Operación segura
    </p>
  </aside>
</template>

<script setup lang="ts">
import { StoreIcon } from "@lucide/vue";
import PosBrand from "@/shared/components/PosBrand.vue";
import PosHeading from "@/shared/components/PosHeading.vue";
</script>
