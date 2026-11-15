import type { Belt } from '~/utils/enums/tehcniques';

export type Technique = {
  name: string;
  belt: Belt;
  category: Category;
  translation: string;
  video: string;
  id: number;
};
export type Techniques = Technique[];

export const get = async (): Promise<Techniques> => {
  const supabase = useSupabase();

  const { data } = await supabase
    .from('Techniques')
    .select('*')
    .overrideTypes<Techniques, { merge: false }>();

  console.log(data);

  return data ?? [];
};
