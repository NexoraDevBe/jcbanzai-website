<script setup lang="ts" generic="T extends { id: string | number }">
const props = withDefaults(
  defineProps<{
    row: T;
    column: keyof T;
    value: boolean;
    editable?: boolean;
    visible?: boolean;
  }>(),
  {
    editable: true,
    visible: true,
  },
);

const emit = defineEmits<{
  commit: [boolean];
}>();

const { cancelEdit, startLoading, isLoading } = useEditableCell<T>();
const loading = computed(() => isLoading(props.row, props.column));
const localValue = ref<boolean>(props.value);

const handleCommit = () => {
  if (!props.editable) return;

  startLoading(props.row, props.column);
  emit('commit', localValue.value);
  cancelEdit();
};
</script>

<template>
  <div class="checkbox-container">
    <template v-if="visible">
      <input
        v-model="localValue"
        class="dmsans-500"
        type="checkbox"
        :disabled="!editable"
        @change="handleCommit"
      />
    </template>

    <span v-else>••••••</span>
  </div>

  <div v-show="loading" class="loadingState" />
</template>

<style scoped lang="scss">
.checkbox-container {
  display: flex;
  justify-content: flex-end;
  width: fit-content;
  padding: 0.15rem 0.3rem;
}
.error {
  border: 1px solid var(--danger-70);
  background: var(--danger-40);
}
.loadingState {
  position: absolute;
  inset: 0;
  background: var(--primary-20);
  backdrop-filter: blur(5px);
  z-index: 10;
}
</style>
