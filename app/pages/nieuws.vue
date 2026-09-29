<script setup lang="ts">
import type { News } from '~/types';

onMounted(async () => {
  await newsStore.fetchNewsposts();
});

const newsStore = useNewsStore();

const posts = computed<News[]>(() => newsStore.newsposts.filter((n) => n.post));
</script>

<template>
  <main id="nieuws-page">
    <h1>Nieuws</h1>
    <MoleculeMasonryGrid :items="posts">
      <template #default="{ item }">
        <MoleculeNewsCard :post="item as News" />
      </template>
    </MoleculeMasonryGrid>
  </main>
</template>

<style scoped lang="scss">
#nieuws-page {
  min-height: 40vh;
}
</style>
