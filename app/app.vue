<script setup lang="ts">
useHead({
  title: 'Judoclub Banzai',
});
const route = useRoute();

watch(
  () => route.fullPath,
  (newPath) => {
    console.log('Route changed:', newPath);
  },
);
</script>

<template>
  <NuxtLayout />
</template>
