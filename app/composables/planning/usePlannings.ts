import { useQuery } from '@tanstack/vue-query';
import { api } from '~/utils/query';
import type { Plannings } from '~/utils/query/plannings/get';
import { QueryKey, type QueryKeyType } from '~/utils/query/queryKey';

export type PlanningParams = {
  from: string | undefined;
  to: string | undefined;
};

export const usePlannings = (params?: PlanningParams) => {
  const now = new Date();
  const threeMonthsAgo = new Date(now);
  threeMonthsAgo.setMonth(now.getMonth() - 3);

  const year = now.getFullYear();
  const month = now.getMonth() + 1;

  const { data, ...rest } = useQuery<Plannings, Error, Plannings, QueryKeyType[]>({
    queryKey: [QueryKey.PLANNINGS],
    queryFn: () =>
      api.plannings.get({
        from: params?.from ?? `${threeMonthsAgo.getFullYear()}-${threeMonthsAgo.getMonth() + 1}-01`,
        to: params?.to ?? `${year + 1}-${month}-01`,
      }),
  });

  const distinctMonthOptions = computed(() => {
    const months = new Map<string, string>();

    for (const item of data.value ?? []) {
      const sortKey = item.day.slice(0, 7);
      if (!months.has(sortKey)) {
        months.set(sortKey, formatDateTo(item.day, 'YM'));
      }
    }

    return Array.from(months.entries())
      .sort()
      .reverse()
      .map(([value, label]) => ({ value, label }));
  });

  const planningByMonth = computed(() => {
    const map = new Map<string, Plannings>();

    for (const item of data.value ?? []) {
      const month = item.day.slice(0, 7);
      const bucket = map.get(month);
      if (bucket) {
        bucket.push(item);
      } else {
        map.set(month, [item]);
      }
    }

    return map;
  });

  const generate = (year: number, month: number) => {
    api.plannings.generate.insert({ year, month });
  };

  return { data, ...rest, planningByMonth, distinctMonthOptions, generate };
};
