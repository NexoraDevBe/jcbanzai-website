<script setup lang="ts">
defineProps<{ variant: string; className?: string }>();

export type BadgeVariants = 'default' | 'success' | 'warning' | 'danger' | 'secondary';
</script>
<template>
  <div class="badge" :class="variant">
    <slot />
  </div>
</template>
<style lang="scss" scoped>
.badge {
  padding: 0.1rem 0.4rem;
  border-radius: 100px;
  width: fit-content;

  &.default,
  & {
    background-color: var(--gray-300);
    color: var(--secondary);
  }

  &.success {
    background-color: var(--success);
    color: var(--light);

    &.dashed {
      padding: calc(0.1rem - 4px) 0.4rem;
      background-color: var(--success-20);
      border: 2px dashed var(--success);
      color: var(--light);
    }
  }

  &.warning {
    background-color: var(--warning);
    color: var(--dark);

    &.dashed {
      padding: calc(0.1rem - 4px) 0.4rem;
      background-color: var(--warning-20);
      border: 2px dashed var(--warning);
      color: var(--secondary);
    }
  }

  &.danger {
    background-color: var(--danger);
    color: var(--light);
  }

  &.secondary {
    background-color: var(--secondary);
    color: var(--primary);
  }

  // WEEKDAYS
  &.maandag {
    background-color: var(--monday);
    color: var(--light);
  }

  &.dinsdag {
    background-color: var(--tuesday);
    color: var(--light);
  }

  &.woensdag {
    background-color: var(--wednesday);
    color: var(--dark);
  }

  &.donderdag {
    background-color: var(--thursday);
    color: var(--dark);
  }

  &.vrijdag {
    background-color: var(--friday);
    color: var(--light);
  }

  &.zaterdag {
    background-color: var(--saturday);
    color: var(--light);
  }

  &.zondag {
    background-color: var(--sunday);
    color: var(--dark);
  }
}
</style>
