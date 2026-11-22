<script setup lang="ts">
import { useAuth } from '~/composables/auth/useAuth';

const dashboardItems = [
  { to: '/dashboard', label: 'Overzicht' },
  { to: '/dashboard/ledenlijst', label: 'Ledenlijst' },
  { to: '/dashboard/leerlijn', label: 'Leerlijn' },
  { to: '/dashboard/planning', label: 'Planning' },
  { to: '/dashboard/nieuws', label: 'Nieuws' },
];

const route = useRoute();
const dashboardpath = computed(() => route.path.split('/')[1]);
const authpath = computed(() => route.path === '/dashboard/auth');
const { authUser } = useAuth();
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
            <NuxtLink to="/dashboard" class="nav-link">
              <IconDashboard />
              <span class="nav-label">Overzicht</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/dashboard/ledenlijst" class="nav-link">
              <IconMembers />
              <span class="nav-label">Leden</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/dashboard/leerlijn" class="nav-link">
              <IconAcademicCap />
              <span class="nav-label">Leerlijn</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/dashboard/planning" class="nav-link">
              <IconCalendar />
              <span class="nav-label">Planning</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/dashboard/nieuws" class="nav-link">
              <IconNews />
              <span class="nav-label">Nieuws</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
      <div class="logout">
        <a v-if="authUser" class="nav-link" @click="logout"
          ><IconLogout />
          <span class="nav-label">Logout</span>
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
  background: var(--secondary-20);
  border-radius: 0.5rem;
  border: 1px solid var(--secondary-40);
}

header {
  width: 100dvw;
  margin: 0;
  padding: 1rem var(--page-margin) 0;

  nav {
    display: grid;
    grid-template-columns: repeat(3, 1fr);

    .nav-link {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 0rem;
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

      &:hover {
        gap: 0.5rem;

        .nav-label {
          max-width: 150px;
        }
      }
    }

    .website {
      justify-self: flex-start;
      @include nav-style;
    }

    .navigation {
      display: flex;
      justify-content: center;

      .nav-list {
        list-style-type: none;
        @include nav-style;
      }
    }

    .logout {
      justify-self: flex-end;
      @include nav-style;
    }
  }
}
</style>
