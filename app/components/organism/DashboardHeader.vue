<script setup lang="ts">
import { useQueryClient } from '@tanstack/vue-query';
import { useAuth } from '~/composables/auth/useAuth';
import { Role } from '~/utils/enums/roles';
import { QueryKey } from '~/utils/query/queryKey';

const route = useRoute();
const dashboardpath = computed(() => route.path.split('/')[2]);
const authpath = computed(() => route.path === '/dashboard/auth');
const { authUser, logout, role } = useAuth();

const hasUser = computed(() => role.value != null && isAllowedAccess(role.value, Role.USER));

const queryClient = useQueryClient();

watchEffect(() => {
  console.log('HEADER STATE', {
    user: authUser.value?.id,
    role: role.value,
    cachedRole: queryClient.getQueryData([QueryKey.ROLE]),
  });
});

onMounted(() => console.log('DashboardHeader mounted'));

onUnmounted(() => console.log('DashboardHeader unmounted'));

watchEffect(() => {
  if (authUser.value == null) navigateTo('/dashboard/auth');
});
</script>

<template>
  <header>
    <nav v-if="!authpath">
      <div class="website">
        <NuxtLink to="/" class="nav-link"
          ><IconWebsite />
          <span class="nav-label">Website</span>
        </NuxtLink>
      </div>
      <div class="navigation">
        <ul class="nav-list">
          <li>
            <NuxtLink
              to="/dashboard"
              class="nav-link"
              :class="{ active: dashboardpath === undefined }"
            >
              <IconDashboard />
              <span class="nav-label">Overzicht</span>
            </NuxtLink>
          </li>
          <li v-if="hasUser">
            <a
              class="nav-link"
              :class="{ active: dashboardpath === 'ledenlijst' }"
              @click="() => navigateTo('/dashboard/ledenlijst')"
            >
              <IconMembers />
              <span class="nav-label">Leden</span>
            </a>
          </li>
          <li>
            <NuxtLink
              to="/dashboard/leerlijn"
              class="nav-link"
              :class="{ active: dashboardpath === 'leerlijn' }"
            >
              <IconAcademicCap />
              <span class="nav-label">Leerlijn</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/dashboard/planning"
              class="nav-link"
              :class="{ active: dashboardpath === 'planning' }"
            >
              <IconCalendar />
              <span class="nav-label">Planning</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/dashboard/nieuws"
              class="nav-link"
              :class="{ active: dashboardpath === 'nieuws' }"
            >
              <IconNews />
              <span class="nav-label">Nieuws</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
      <div class="logout">
        <a v-if="authUser" class="nav-link" @click="logout">
          <IconLogout color="accent" />
          <span class="nav-label">Uitloggen</span>
        </a>
      </div>
    </nav>
  </header>
</template>

<style scoped lang="scss">
@mixin nav-style {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  width: fit-content;
  height: fit-content;
  margin: 0;
  padding: 0.5rem;
  background: var(--secondary-10);
  border-radius: 0.5rem;
  border: 1px solid var(--secondary-20);
  backdrop-filter: blur(4px);
  pointer-events: all;
}

header {
  width: 100dvw;
  margin: 0;
  padding: 1rem var(--page-margin) 0;
  position: relative;
  min-height: 3.5rem;

  nav {
    inset: 0;
    position: fixed;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    height: 100dvh;
    padding: 1rem var(--page-margin);
    z-index: 1000;
    pointer-events: none;

    .nav-link {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 0;
      text-decoration: none;
      font-weight: 400;
      transition: gap 0.2s ease-in-out;
      color: var(--secondary);
      cursor: pointer;

      .nav-label {
        max-width: 0;
        overflow: hidden;
        white-space: nowrap;
        transition: max-width 0.3s ease-in-out;
      }

      &.active {
        ::after {
          position: absolute;
          display: block;
          inset: -0.25rem;
          background: var(--accent-50);
          border-radius: 0.5rem;
          content: '';
          z-index: -1;
        }
      }
    }

    .website {
      order: 1;
      justify-self: flex-start;
      @include nav-style;
    }

    .navigation {
      order: 3;
      grid-column: span 2;
      display: flex;
      justify-content: center;
      align-self: flex-end;

      .nav-list {
        list-style-type: none;
        @include nav-style;
      }
    }

    .logout {
      order: 2;
      justify-self: flex-end;
      @include nav-style;
    }
  }
}

@media screen and (width >= 48rem) {
  header {
    nav {
      grid-template-columns: repeat(3, 1fr);
      height: fit-content;

      .nav-link {
        &:hover {
          gap: 0.5rem;

          .nav-label {
            max-width: 150px;
          }
        }

        &.active {
          gap: 0.5rem;

          ::after {
            inset: -0.25rem -0.5rem;
          }

          .nav-label {
            max-width: 150px;
          }
        }
      }

      .navigation {
        order: 2;
        grid-column: span 1;

        .nav-list {
          padding: 0.5rem 0.75rem;
        }
      }

      .logout {
        order: 3;
      }
    }
  }
}
</style>
