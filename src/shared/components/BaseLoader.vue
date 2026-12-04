<script setup lang="ts">
import type { IBaseLoaderProps } from "@/shared/interfaces/BaseLoader";

withDefaults(defineProps<IBaseLoaderProps>(), {
  size: 24,
});
</script>

<template>
  <span
    role="status"
    aria-label="Cargando"
    class="inline-block animate-spin rounded-full border-2 border-muted border-t-primary"
    :style="{ width: `${size}px`, height: `${size}px` }"
  />
</template>
