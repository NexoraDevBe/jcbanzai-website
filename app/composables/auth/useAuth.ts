import type { User } from '@supabase/supabase-js';
import { useQuery, useQueryClient } from '@tanstack/vue-query';
import type { Role } from '~/utils/enums/roles';
import { api } from '~/utils/query';
import { QueryKey, type QueryKeyType } from '~/utils/query/queryKey';

export const useAuth = () => {
  const queryClient = useQueryClient();

  const login = async (email: string, password: string) => {
    const { data, error } = await api.auth.login({ email, password });
    if (!error && data) {
      queryClient.setQueryData([QueryKey.AUTH_USER], data.user);
      await queryClient.invalidateQueries({ queryKey: [QueryKey.ROLE] });
    }
  };

  const register = async (email: string, password: string) => {
    const { data, error } = await api.auth.register({ email, password });
    if (!error && data?.user) {
      queryClient.setQueryData([QueryKey.AUTH_USER], data.user);
      await queryClient.invalidateQueries({ queryKey: [QueryKey.ROLE] });
    }
  };

  const logout = async () => {
    await api.auth.logout();
    queryClient.setQueryData([QueryKey.AUTH_USER], null);
    queryClient.removeQueries({ queryKey: [QueryKey.ROLE] });
  };

  const { data: authUser, ...authRest } = useQuery<User | null, Error, User | null, QueryKeyType[]>(
    {
      queryKey: [QueryKey.AUTH_USER],
      queryFn: api.auth.user,
    },
  );

  const { data: role, ...roleRest } = useQuery<Role, Error, Role, QueryKeyType[]>({
    queryKey: [QueryKey.ROLE],
    queryFn: api.auth.role,
  });

  return { login, register, logout, authUser, authRest, role, roleRest };
};
