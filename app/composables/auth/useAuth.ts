import type { User } from '@supabase/supabase-js';
import { useQuery, useQueryClient } from '@tanstack/vue-query';
import type { Role } from '~/utils/enums/roles';
import { api } from '~/utils/query';
import { QueryKey } from '~/utils/query/queryKey';

export const useAuth = () => {
  const queryClient = useQueryClient();

  const authQuery = useQuery<User | null>({
    queryKey: [QueryKey.AUTH_USER],
    queryFn: api.auth.user,
  });

  const userId = computed(() => authQuery.data.value?.id);

  const roleQuery = useQuery<Role | null>({
    queryKey: [QueryKey.ROLE, userId],
    queryFn: api.auth.role,
    enabled: computed(() => !!userId.value),
  });

  const login = async (email: string, password: string) => {
    const { data, error } = await api.auth.login({ email, password });
    if (error || !data?.user) return;
    queryClient.setQueryData([QueryKey.AUTH_USER], data.user);
  };

  const register = async (email: string, password: string) => {
    const { data, error } = await api.auth.register({ email, password });
    if (error || !data?.user) return;
    queryClient.setQueryData([QueryKey.AUTH_USER], data.user);
  };

  const logout = async () => {
    await api.auth.logout();
    queryClient.setQueryData([QueryKey.AUTH_USER], null);
    queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== QueryKey.AUTH_USER });
    await navigateTo('/dashboard/auth');
  };

  return {
    login,
    register,
    logout,
    authUser: authQuery.data,
    role: roleQuery.data,
  };
};
