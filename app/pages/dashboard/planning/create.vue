<script setup lang="ts">
import type { ColumnDef } from '~/components/molecule/table/Table.vue';
import { useAuth } from '~/composables/auth/useAuth';
import { usePlannings } from '~/composables/planning/usePlannings';
import { useTrainers } from '~/composables/trainers/useTrainers';
import { PlanningType, PlanningTypeLabel } from '~/utils/enums/planning';
import { formatEnumToOptions } from '~/utils/inputs/formatter';
import type { Planning } from '~/utils/query/plannings/get';
import { Role } from '~/utils/enums/roles';

definePageMeta({
  middleware: 'auth',
  requiredRole: Role.ADMIN,
  layout: 'dashboard',
});

const now = new Date();
const year = now.getFullYear();
const month = now.getMonth() + 1;

const selectedMonth = ref<string>(`${year}-${month.toString().padStart(2, '0')}`);

const { isLoading, distinctMonthOptions, planningByMonth } = usePlannings();
const { trainerNameById, trainerEmailById, options: trainerOptions } = useTrainers();
const { authUser } = useAuth();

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
  {
    key: 'beschikbaar',
    label: 'Beschikbaar',
    filter: true,
    sort: true,
  },
]);

const allowedMonths = computed(() => {
  const generated = [...distinctMonthOptions.value.map((m) => m.value)];

  for (let i = 1; i <= 12; i++) {
    if (month + i > 12) {
      const ty = year + 1;
      const tm = month + i - 12;

      if (!generated.some((g) => g.year === ty && g.month === tm)) {
        generated.push({ year: ty, month: tm });
      }
    } else {
      if (!generated.some((g) => g.year === year && g.month === month + i)) {
        generated.push({ year, month: month + i });
      }
    }
  }

  return generated;
});

const cMonth = ref<number>();
const cYear = ref<number>();

const setCreateMonth = (year: number, month: number) => {
  cMonth.value = month;
  cYear.value = year;
};
</script>

<template>
  <main id="planning-page">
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
          class-name="danger"
          @click="() => navigateTo('/dashboard/planning/create')"
        >
          Genereren
        </AtomTableButton>
        <AtomTableButton
          class-name="warning"
          @click="() => navigateTo('/dashboard/planning/beschikbaarheden')"
        >
          Beschikbaarheden
        </AtomTableButton>
        <AtomTableButton class-name="ghost" @click="() => navigateTo('/dashboard/planning')">
          Terug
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

        <template #cell-planning="{ row, cell, key }">
          <AtomTableMultiSelect :row="row" :column="key" :value="cell" :options="trainerOptions">
            <template #default="{ value }">
              <AtomBadge
                v-for="option in value"
                :key="option"
                :variant="
                  trainerEmailById.get(option) === authUser?.email ? 'secondary' : 'default'
                "
              >
                {{ trainerNameById.get(option) }}
              </AtomBadge>
            </template>
          </AtomTableMultiSelect>
        </template>

        <template #cell-beschikbaar="{ row, cell, key }">
          <AtomTableMultiSelect :row="row" :column="key" :value="cell" :options="trainerOptions">
            <template #default="{ value }">
              <AtomBadge
                v-for="option in value"
                :key="option"
                :variant="
                  trainerEmailById.get(option) === authUser?.email ? 'secondary' : 'default'
                "
              >
                {{ trainerNameById.get(option) }}
              </AtomBadge>
            </template>
          </AtomTableMultiSelect>
        </template>
      </MoleculeTable>
    </section>
  </main>
</template>

<style scoped lang="scss">
#planning-page {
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
