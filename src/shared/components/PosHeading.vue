<script setup lang="ts">
import { computed } from "vue";
import type { IPosHeadingProps } from "../interfaces/PosHeading";

const props = withDefaults(defineProps<IPosHeadingProps>(), {
  level: 2,
  variant: "headline",
});

const tag = computed(() => `h${props.level}` as const);

const variantClasses = {
  display: "font-display text-display-lg-mobile text-balance text-on-surface lg:text-display-lg",
  headline: "font-headline text-headline-lg text-on-surface",
  title: "font-headline text-title-lg leading-none text-on-surface",
} as const;
</script>

<template>
  <component :is="tag" :class="variantClasses[variant]">
    <slot />
  </component>
</template>
