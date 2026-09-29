<script setup lang="ts">
import type { ColumnDef } from '~/components/molecule/table/Table.vue';
import { useAuth } from '~/composables/auth/useAuth';
import { usePlannings } from '~/composables/planning/usePlannings';
import { useTrainers } from '~/composables/trainers/useTrainers';
import { PlanningType, PlanningTypeLabel } from '~/utils/enums/planning';
import { Role, RoleMap } from '~/utils/enums/roles';
import { formatEnumToOptions } from '~/utils/inputs/formatter';
import type { Planning } from '~/utils/query/plannings/get';

definePageMeta({
  middleware: 'auth',
  requiredRole: Role.USER,
  layout: 'dashboard',
});

// Fetch planning on mount
const now = new Date();
const year = now.getFullYear();
const month = now.getMonth() + 1;

const selectedMonth = ref<string>(`${year}-${month.toString().padStart(2, '0')}`);

const { isLoading, distinctMonthOptions, planningByMonth } = usePlannings();
const { trainerNameById, trainerEmailById } = useTrainers();
const { authUser, role } = useAuth();

const safeData = computed(
  () => planningByMonth.value.get(selectedMonth.value ?? `${year}-${month}`) ?? [],
);

const columns = computed<ColumnDef<Planning>[]>(() => [
  {
    key: 'weekday',
    label: 'Dag',
    filter: true,
  },
  {
    key: 'day',
    label: 'Datum',
    type: 'date',
    sticky: true,
    filter: true,
    sort: true,
  },
  {
    key: 'type',
    label: 'Type',
    options: formatEnumToOptions(PlanningType, PlanningTypeLabel),
    filter: true,
    sort: true,
  },
  {
    key: 'planning',
    label: 'Planning',
    filter: true,
    sort: true,
  },
  // {
  //   key: 'beschikbaar',
  //   label: 'Beschikbaar',
  //   filter: true,
  //   sort: true,
  // },
]);
</script>

<template>
  <main id="trainers-page">
    <section class="data-table-container">
      <MoleculeTableActions :columns="columns" :data="[]" hide-filter hide-search hide-sort>
        <template #left>
          <select v-model="selectedMonth" class="form-select mr-auto">
            <option
              v-for="dMonth in distinctMonthOptions"
              :key="dMonth.value"
              :value="dMonth.value"
            >
              {{ dMonth.label }}
            </option>
          </select>
        </template>
        <AtomTableButton
          v-if="isAllowedAccess(role, Role.ADMIN)"
          :disabled="false"
          class-name="success"
          @click="() => navigateTo('/dashboard/planning/create')"
        >
          Planning
        </AtomTableButton>
        <AtomTableButton
          :disabled="false"
          class-name="warning"
          @click="() => navigateTo('/dashboard/planning/beschikbaarheden')"
        >
          Beschikbaarheden
        </AtomTableButton>
      </MoleculeTableActions>

      <MoleculeTable
        :columns="columns"
        :data="safeData"
        :is-loading="isLoading"
        storage-key="plannings-table"
        resizable
        reorderable
      >
        <template #cell-weekday="{ cell }">
          <AtomTableCell class-name="badge-wrapper">
            <AtomBadge :variant="cell">
              {{ cell }}
            </AtomBadge>
          </AtomTableCell>
        </template>

        <template #cell-day="{ cell }">
          <AtomTableCell :value="formatDateTo(cell, 'MMD')" :badge="cell" />
        </template>

        <template #cell-planning="{ cell }">
          <AtomTableCell class-name="badge-wrapper">
            <AtomBadge
              v-for="item in cell.filter(Boolean)"
              :key="item"
              :variant="trainerEmailById.get(item) === authUser?.email ? 'secondary' : 'default'"
            >
              {{ trainerNameById.get(item) }}
            </AtomBadge>
          </AtomTableCell>
        </template>
      </MoleculeTable>
    </section>
  </main>
</template>

<style scoped lang="scss">
#trainers-page {
  padding: 4rem 0 calc(var(--page-margin) / 2);
  margin-bottom: 0;
  height: 100dvh;

  .data-table-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-height: 0;
    height: 100%;
  }
}
</style>
