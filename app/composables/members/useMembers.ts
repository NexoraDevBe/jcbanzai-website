import { useQuery } from '@tanstack/vue-query';
import { api } from '~/utils/query';
import type { Members } from '~/utils/query/members/get';
import { QueryKey, type QueryKeyType } from '~/utils/query/queryKey';

export const useMembers = () => {
  const { data, ...rest } = useQuery<Members, Error, Members, QueryKeyType[]>({
    queryKey: [QueryKey.MEMBERS],
    queryFn: api.members.get,
  });

  const memberByNameAndDate = computed(() => {
    return new Set(
      (data.value ?? []).map(
        (member) => `${member.voornaam}|${member.naam}|${member.geboorte_datum}`,
      ),
    );
  });

  const exists = (voornaam: string, naam: string, geboorteDatum: string) => {
    return memberByNameAndDate.value.has(`${voornaam}|${naam}|${geboorteDatum}`);
  };

  const newMembers = computed(() =>
    (data.value ?? []).filter((member) => member.created_at !== '2025-09-30T19:46:25.22567+00:00'),
  );

  const newMembersCount = computed(
    () => newMembers.value.filter((member) => member.updated_at === member.created_at).length,
  );

  const memberDates = computed(() =>
    newMembers.value.map((member) => member.created_at).map((d) => new Date(d)),
  );

  const monthlyCounts = computed(() => groupByMonth(memberDates.value));
  const weeklyCounts = computed(() => groupByWeek(memberDates.value));

  return {
    data,
    ...rest,
    exists,
    memberByNameAndDate,
    newMembersCount,
    monthlyCounts,
    weeklyCounts,
  };
};
