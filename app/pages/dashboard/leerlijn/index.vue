<script setup lang="ts">
import { useTechniquesStore } from '~/stores/techniques';
import { useUserStore } from '~/stores/user';
import type { Column } from '~/types';
import { useTechniques } from '~/composables/techniques/useTechniques';

definePageMeta({
  middleware: 'auth',
  layout: 'dashboard',
});

const userStore = useUserStore();
const techniquesStore = useTechniquesStore();

onMounted(async () => {
  await Promise.all([techniquesStore.fetchTechniques(), techniquesStore.fetchFilterOptions()]);
});

const disabled = computed(() => userStore.userRole === 'user');

const beltOptions = [
  { value: 'white', label: 'wit' },
  { value: 'yellow', label: 'geel' },
  { value: 'orange', label: 'oranje' },
  { value: 'green', label: 'groen' },
  { value: 'blue', label: 'blauw' },
  { value: 'brown', label: 'bruin' },
  { value: 'black', label: 'zwart' },
  { value: '', label: '/' },
];

const categoryOptions = [
  { value: 'protocol', label: 'protocol' },
  { value: 'val', label: 'val' },
  { value: 'worp', label: 'worp' },
  { value: 'houdgreep', label: 'houdgreep' },
  { value: 'wurging', label: 'wurging' },
  { value: 'klem', label: 'klem' },
  { value: 'kata', label: 'kata' },
];

const {data} = useTechniques()

const columns: ColumnDef[] = [
  { key: 'id', label: 'ID', type: 'readonly', className: 'id', sticky: true },
  { key: 'name', label: 'Japanse naam', type: 'text', className: 'name' },
  { key: 'belt', label: 'Gordel', type: 'select', options: beltOptions, className: 'belt' },
  {
    key: 'category',
    label: 'Categorie',
    type: 'select',
    options: categoryOptions,
    className: 'category',
  },
  { key: 'translation', label: 'Vertaling', type: 'text', className: 'translation' },
  { key: 'video', label: 'Video', type: 'text', className: 'video' },
];

const selectedRows = ref<number[]>([]);
const handleEmitDelete = (rowId: number[]) => {
  selectedRows.value = rowId;
};
const handleDelete = () => {
  if (selectedRows.value.length <= 0) return;
  const answer = window.confirm(
    `Ben je zeker dat je de rij(en) ${selectedRows.value} wilt verwijderen`,
  );
  if (answer) {
    for (const id of selectedRows.value) {
      techniquesStore.removeTechnique(id);
    }
  }
};
</script>

<template>
  <main id="leerlijn-page">
    <MoleculePageHeader title="Leerlijn">
      <template #left-actions>
        <button
          @click="techniquesStore.saveChanges"
          class="warning"
          :disabled="!techniquesStore.hasUnsavedChanges || techniquesStore.isSaving || disabled"
        >
          {{
            techniquesStore.isSaving
              ? 'Bezig...'
              : `Opslaan${techniquesStore.changedCount > 0 ? ` (${techniquesStore.changedCount})` : ''}`
          }}
        </button>
      </template>
      <template #right-actions>
        <button :disabled="disabled" class="success">Toevoegen</button>
        <button
          :disabled="userStore.userRole === 'user' || selectedRows.length <= 0"
          class="danger"
          @click="handleDelete"
        >
          Verwijderen
        </button>
      </template>
    </MoleculePageHeader>

    <section class="data-table-container">
      <MoleculeDataTable
        v-if="!techniquesStore.isLoading"
        :columns="columns"
        :data="techniquesStore.techniques"
        :filter-items="techniquesStore.filterItems"
        :active-filters="techniquesStore.activeFilters"
        :sort-key="techniquesStore.sortKey"
        :sort-order="techniquesStore.sortOrder"
        :changed-coords="techniquesStore.changedCoords"
        :search-query="techniquesStore.searchQuery"
        @sort="techniquesStore.setSort"
        @filter="techniquesStore.setFilter"
        @update="techniquesStore.updateTechniqueField"
        @search="techniquesStore.setSearch"
        @delete="handleEmitDelete"
      />
      <div v-else class="loading">
        <AtomLoader />
      </div>
    </section>
    <section class="data-table-container">
      <MoleculeTableActions
        v-model:search="search"
        v-model:sort="sort"
        v-model:filters="filters"
        :columns="columns"
        :data="safeData"
        search-placeholder="Zoek op naam, gemeente..."
      >
        <AtomTableButton
          v-if="isAllowedAccess(role, Role.SUPER_ADMIN)"
          :disabled="upsert.isPending.value"
          @click="handleDownloadClick"
        >
          <IconDownload :size="16" :stroke-width="2" color="secondary" />
        </AtomTableButton>
        <AtomTableButton
          :disabled="upsert.isPending.value"
          class-name="success"
          @click="() => navigateTo('/dashboard/ledenlijst/create')"
        >
          <IconAddCross :size="16" :stroke-width="2" color="light" />
          Toevoegen
        </AtomTableButton>
      </MoleculeTableActions>

      <MoleculeTable
        :columns="columns"
        :data="filteredData ?? []"
        :is-loading="isLoading"
        storage-key="members-table"
        resizable
        reorderable
      >
        <template #cell-voornaam="{ row, cell, key }">
          <AtomTableInput
            :loading="upsert.isPending"
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-naam="{ row, cell, key }">
          <AtomTableInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-opvolging="{ row, cell, key }">
          <AtomTableTextarea
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-lidgeld_opmerkingen="{ row, cell, key }">
          <AtomTableTextarea
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-created_at="{ cell }">
          <AtomTableCell :value="formatDateTime(cell)" />
        </template>

        <template #cell-updated_at="{ cell }">
          <AtomTableCell :value="formatDateTime(cell)" />
        </template>

        <template #cell-actief="{ row, cell, key }">
          <AtomTableCheckbox
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-vergunning="{ row, cell, key }">
          <AtomTableInput
            :type="InputType.NUMBER"
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-geslacht="{ row, cell, key }">
          <AtomTableSelect
            :row="row"
            :column="key"
            :value="cell"
            :options="formatEnumToOptions(Geslacht, GeslachtLabel)"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-nationaliteit="{ row, cell, key }">
          <AtomTableSelect
            :row="row"
            :column="key"
            :value="cell"
            :options="countryOptions"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-graad="{ row, cell, key }">
          <AtomTableSelect
            :row="row"
            :column="key"
            :value="cell"
            :options="formatEnumToOptions(Graad, GraadLabel)"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-straat="{ row, cell, key }">
          <AtomTableInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-postcode="{ row, cell, key }">
          <AtomTableInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-gemeente="{ row, cell, key }">
          <AtomTableInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-gsm="{ row, cell, key }">
          <AtomTableInput
            :type="InputType.PHONE"
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-telefoon="{ row, cell, key }">
          <AtomTableInput
            :type="InputType.PHONE"
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-wedstrijd_training="{ row, cell, key }">
          <AtomTableInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-emails="{ row, cell, key }">
          <AtomTableListInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-dojos="{ row, cell, key }">
          <AtomTableMultiSelect
            :row="row"
            :column="key"
            :value="cell"
            :options="formatEnumToOptions(Dojo)"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-geboorte_datum="{ row, cell, key }">
          <AtomTableDateInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-gordel_behaald_op="{ row, cell, key }">
          <AtomTableDateInput
            :row="row"
            :column="key"
            :value="cell"
            @commit="onCommit(row, key, $event)"
          />
        </template>

        <template #cell-vergunning_geldig_tot="{ row, cell, key }">
          <AtomTableDateInput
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
  margin-bottom: var(--page-margin);

  .loading {
    width: 100%;
    height: 50vh;
    font-size: 1.3rem;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
