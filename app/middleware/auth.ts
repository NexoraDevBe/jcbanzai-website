import { useQueryClient } from '@tanstack/vue-query';
import { api } from '~/utils/query';
import { QueryKey } from '~/utils/query/queryKey';
import type { Role } from '~/utils/enums/roles';

export default defineNuxtRouteMiddleware(async (to) => {
  const nuxtApp = useNuxtApp();
  const queryClient = nuxtApp.vueApp.runWithContext(() => useQueryClient());

  const authUser = await queryClient
    .query({ queryKey: [QueryKey.AUTH_USER], queryFn: api.auth.user, staleTime: 'static' })
    .catch(() => null);

  const isDashboard = to.path.includes('dashboard');
  const isAuthPage = to.path.includes('/dashboard/auth');

  if (!authUser) {
    if (isDashboard && !isAuthPage) return navigateTo('/dashboard/auth');
    return;
  }

  if (isAuthPage) return navigateTo('/dashboard');

  const role = await queryClient
    .query({ queryKey: [QueryKey.ROLE], queryFn: api.auth.role, staleTime: 'static' })
    .catch(() => null);

  if (!role) return navigateTo('/unauthorized');

  const requiredRole = to.meta.requiredRole as Role | undefined;
  if (requiredRole && !isAllowedAccess(role, requiredRole)) {
    return navigateTo('/dashboard');
  }
});
