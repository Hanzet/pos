<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { ChevronLeftIcon, ChevronRightIcon } from "@lucide/vue";
import BaseButton from "./BaseButton.vue";
import type { IBaseCarouselProps } from "@/shared/interfaces/BaseCarousel";

const props = withDefaults(defineProps<IBaseCarouselProps>(), {
  numVisible: 1,
  numScroll: 1,
  circular: false,
  showNavigators: true,
  showIndicators: true,
  autoplayInterval: 0,
});

const index = ref(0);
let timer: ReturnType<typeof setInterval> | undefined;

const positions = computed(() =>
  Math.max(1, props.value.length - props.numVisible + 1),
);

const goTo = (target: number) => {
  const last = positions.value - 1;
  if (props.circular) {
    index.value = ((target % positions.value) + positions.value) % positions.value;
    return;
  }
  index.value = Math.min(Math.max(target, 0), last);
};

const next = () => goTo(index.value + props.numScroll);
const prev = () => goTo(index.value - props.numScroll);

onMounted(() => {
  if (props.autoplayInterval > 0) {
    timer = setInterval(next, props.autoplayInterval);
  }
});

onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <div class="relative w-full">
    <div class="overflow-hidden">
      <div
        class="flex transition-transform duration-300"
        :style="{ transform: `translateX(-${index * (100 / numVisible)}%)` }"
      >
        <div
          v-for="(item, itemIndex) in value"
          :key="itemIndex"
          class="shrink-0 px-2"
          :style="{ flexBasis: `${100 / numVisible}%` }"
        >
          <slot :item="item" />
        </div>
      </div>
    </div>

    <template v-if="showNavigators">
      <BaseButton
        variant="outline"
        size="sm"
        aria-label="Anterior"
        :icon="ChevronLeftIcon"
        class="absolute top-1/2 left-0 -translate-y-1/2"
        @click="prev"
      />
      <BaseButton
        variant="outline"
        size="sm"
        aria-label="Siguiente"
        :icon="ChevronRightIcon"
        class="absolute top-1/2 right-0 -translate-y-1/2"
        @click="next"
      />
    </template>

    <div v-if="showIndicators" class="mt-2 flex justify-center gap-1.5">
      <button
        v-for="position in positions"
        :key="position"
        type="button"
        :aria-label="`Ir a la diapositiva ${position}`"
        :class="[
          'size-2 cursor-pointer rounded-full transition-colors',
          position - 1 === index ? 'bg-primary' : 'bg-muted-foreground/30',
        ]"
        @click="goTo(position - 1)"
      />
    </div>
  </div>
</template>
