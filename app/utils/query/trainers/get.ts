export type Trainer = {
  id: number;
  naam: string;
  voornaam: string;
  straat: string;
  postcode: string;
  gemeente: string;
  gsm: string;
  email: string;
  check_strafregister: string | null;
  check_door: string | null;
  diplomas: string[] | null;
  titels: string[] | null;
  updated_at: string;
  created_at: string;
};

export type TrainerResponse = Trainer;

export type Trainers = Trainer[];

export const get = async (): Promise<Trainers> => {
  const supabase = useSupabase();

  const { data } = await supabase
    .from('Trainers')
    .select('*')
    .order('voornaam', { ascending: true })
    .overrideTypes<TrainerResponse[], { merge: false }>();

  return data ?? [];
};
