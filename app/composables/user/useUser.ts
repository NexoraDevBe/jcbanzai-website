import { useQuery } from '@tanstack/vue-query';
import { api } from '~/utils/query';
import { QueryKey, type QueryKeyType } from '~/utils/query/queryKey';
import type { Users } from '~/utils/query/user/get';

export const useUsers = () => {
  const { data, ...rest } = useQuery<Users, Error, Users, QueryKeyType[]>({
    queryKey: [QueryKey.USERS],
    queryFn: api.users.get,
  });

  return { data, ...rest };
};
