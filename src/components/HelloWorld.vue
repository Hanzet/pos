<script setup lang="ts">
import { ref } from "vue";
import PrimeInput from "./Inputs/PrimeInput.vue";

const name = ref("");

</script>

<template>
  <PrimeInput
    v-model="name"
    label="Name"
    placeholder="Enter your name"
    required
/>

</template>
