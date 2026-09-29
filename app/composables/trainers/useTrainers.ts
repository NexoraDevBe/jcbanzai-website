import { useQuery } from '@tanstack/vue-query';
import { api } from '~/utils/query';
import { QueryKey, type QueryKeyType } from '~/utils/query/queryKey';
import type { Trainers } from '~/utils/query/trainers/get';

export const useTrainers = () => {
  const { data, ...rest } = useQuery<Trainers, Error, Trainers, QueryKeyType[]>({
    queryKey: [QueryKey.TRAINERS],
    queryFn: api.trainers.get,
  });

  const trainerNaam = (naam: string, voornaam: string) => {
    return `${voornaam} ${naam
      .split(' ')
      .map((naam) => naam.substring(0, 1))
      .join('')}`;
  };

  const options = computed(() =>
    (data.value ?? []).map((trainer) => ({
      value: trainer.id,
      label: trainerNaam(trainer.naam, trainer.voornaam),
    })),
  );

  const trainerNameById = computed(() => {
    return new Map(
      (data.value ?? []).map((trainer) => [
        trainer.id,
        trainerNaam(trainer.naam, trainer.voornaam),
      ]),
    );
  });

  const trainerEmailById = computed(() => {
    return new Map((data.value ?? []).map((trainer) => [trainer.id, trainer.email]));
  });

  return { data, ...rest, options, trainerNameById, trainerEmailById };
};
