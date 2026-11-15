<script setup lang="ts">
import { useTechniques } from '~/composables/techniques/useTechniques';
import type { ColumnDef } from '~/components/molecule/table/Table.vue';
import type { Technique } from '~/utils/query/techniques/get';
import { formatEnumToOptions } from '~/utils/inputs/formatter';
import { Belt, BeltLabel, Category, CategoryLabel } from '~/utils/enums/techniques';

definePageMeta({
  middleware: 'auth',
  layout: 'dashboard',
});

const { isDataColumn } = useTable<Technique>();
// const { cancelLoading } = useEditableCell<Technique>();
// const { role } = useAuth();

const { data, isLoading } = useTechniques();
const safeData = computed(() => data.value ?? []);

const columns = computed<ColumnDef<Technique>[]>(() => [
  { key: 'name', label: 'Japanse naam', search: true },
  { key: 'belt', label: 'Gordel' },
  {
    key: 'category',
    label: 'Categorie',
    options: formatEnumToOptions(Category, CategoryLabel),
  },
  { key: 'translation', label: 'Vertaling' },
  { key: 'video', label: 'Video' },
  { key: 'actions', label: '', virtual: true, width: 60 },
]);

const searchColumns = computed(() =>
  columns.value
    .filter(isDataColumn)
    .filter((c) => c.search)
    .map((c) => c.key),
);

const {
  sort,
  filters,
  search,
  result: filteredData,
} = useTableQuery(safeData, {
  searchKeys: searchColumns.value,
});

const onCommit = (a, b, c) => {
  console.log(a, b, c);
};

const onRemove = (a) => {
  console.log(a);
};
</script>

<template>
  <main id="leerlijn-page">
    <section class="data-table-container">
      <MoleculeTableActions
        v-model:search="search"
        v-model:sort="sort"
        v-model:filters="filters"
        :columns="columns"
        :data="safeData"
        search-placeholder="Zoek op naam, gemeente..."
      >
        <!-- <AtomTableButton
          :disabled="upsert.isPending.value"
          class-name="success"
          @click="() => navigateTo('/dashboard/ledenlijst/create')"
        >
          <IconAddCross :size="16" :stroke-width="2" color="light" />
          Toevoegen
        </AtomTableButton> -->
      </MoleculeTableActions>

      <MoleculeTable
        :columns="columns"
        :data="filteredData ?? []"
        :is-loading="isLoading"
        storage-key="members-table"
        resizable
        reorderable
      >
        <template #cell-name="{ row, cell, key }">
          <AtomTableInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-translation="{ row, cell, key }">
          <AtomTableInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-belt="{ row, cell, key }">
          <AtomTableSelect
            :row="row"
            :column="key"
            :value="cell"
            :options="formatEnumToOptions(Belt, BeltLabel)"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-category="{ row, cell, key }">
          <AtomTableSelect
            :row="row"
            :column="key"
            :value="cell"
            :options="formatEnumToOptions(Category, CategoryLabel)"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-video="{ row, cell, key }">
          <AtomTableInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-actions="{ row, key }">
          <AtomTableDeleteButton
            :row="{ ...row, actions: key }"
            :column="key"
            @delete="onRemove(row.id)"
          />
        </template>
      </MoleculeTable>
    </section>
  </main>
</template>

<style scoped lang="scss">
#leerlijn-page {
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
