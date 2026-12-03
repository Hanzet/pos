<script setup lang="ts">
import Tabs from "primevue/tabs";
import TabList from "primevue/tablist";
import Tab from "primevue/tab";
import TabPanels from "primevue/tabpanels";
import TabPanel from "primevue/tabpanel";
import type {
  IBasePrimeTabMenuProps,
  IBasePrimeTabMenuEmits,
} from "../../interfaces/global/PrimeTabMenu";

defineProps<IBasePrimeTabMenuProps>();

const emit = defineEmits<IBasePrimeTabMenuEmits>();
</script>

<template>
  <Tabs
    :value="modelValue"
    @update:value="emit('update:modelValue', String($event))"
  >
    <TabList>
      <Tab v-for="tab in tabs" :key="tab.value" :value="tab.value">
        {{ tab.label }}
      </Tab>
    </TabList>
    <TabPanels>
      <TabPanel v-for="tab in tabs" :key="tab.value" :value="tab.value">
        <slot :name="tab.value" />
      </TabPanel>
    </TabPanels>
  </Tabs>
</template>
