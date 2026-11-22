<script setup lang="ts">
import { useMembers } from '~/composables/members/useMembers';
import { useUsers } from '~/composables/user/useUser';
import { useOverviewStore } from '~/stores/overview';

definePageMeta({
  middleware: 'auth',
  layout: 'dashboard',
});

const { newMembersCount, monthlyCounts, weeklyCounts } = useMembers();
const { data: users } = useUsers();

const overviewStore = useOverviewStore();

const newMembersMode = ref<'week' | 'maand'>('week');

onMounted(async () => {
  await Promise.all([overviewStore.fetchNewMembersCount(), overviewStore.fetchMembersHistory()]);
});

const changeNewMembersMode = () => {
  newMembersMode.value = newMembersMode.value === 'week' ? 'maand' : 'week';
};
</script>

<template>
  <main id="dashboard-page" class="dashboard-page">
    <h1>Dashboard overzicht</h1>
    <section>
      <MoleculeGraphCard
        :title="'Nieuwe leden'"
        :value="newMembersCount"
        :data="newMembersMode === 'week' ? weeklyCounts : monthlyCounts"
        :mode="newMembersMode"
        @change-mode="changeNewMembersMode"
      />
    </section>
  </main>
</template>

<style scoped lang="scss">
#dashboard-page {
  h1 {
    font-size: 3rem;
    margin: 0 0 1rem 0;
  }

  section {
    display: grid;
    grid-template-columns: repeat(4, minmax(20rem, 1fr));
    gap: 1rem;
  }
}
</style>
