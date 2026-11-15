import { useQuery } from '@tanstack/vue-query';
import { api } from '~/utils/query';
import { QueryKey, type QueryKeyType } from '~/utils/query/queryKey';
import type { Techniques } from '~/utils/query/techniques/get';

export const useTechniques = () => {
  return useQuery<Techniques, Error, Techniques, QueryKeyType[]>({
    queryKey: [QueryKey.TECHNIQUES],
    queryFn: api.techniques.get,
  });
};
