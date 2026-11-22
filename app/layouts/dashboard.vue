<template class="dashboard">
  <div class="page">
    <OrganismDashboardHeader />
    <NuxtPage />
  </div>
</template>

<style scoped lang="scss">
.page {
  display: flex;
  flex-direction: column;
  height: 100dvh;
  max-height: 100dvh;
  gap: 1rem;
}

.page-enter-active,
.page-leave-active {
  transition: none;
}
</style>
