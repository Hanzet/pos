<script setup lang="ts">
import Carousel from "primevue/carousel";
import type { IBasePrimeCarouselProps } from "../../interfaces/global/PrimeCarousel";

withDefaults(defineProps<IBasePrimeCarouselProps>(), {
  numVisible: 1,
  numScroll: 1,
  circular: false,
  showNavigators: true,
  showIndicators: true,
  autoplayInterval: 0,
  orientation: "horizontal",
});
</script>

<template>
  <Carousel
    :value="value"
    :num-visible="numVisible"
    :num-scroll="numScroll"
    :circular="circular"
    :show-navigators="showNavigators"
    :show-indicators="showIndicators"
    :autoplay-interval="autoplayInterval"
    :orientation="orientation"
  >
    <template #item="slotProps">
      <slot :item="slotProps.data" />
    </template>
  </Carousel>
</template>
