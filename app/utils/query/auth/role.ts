import type { Role } from '~/utils/enums/roles';

export const role = async (): Promise<Role> => {
  const supabase = useSupabase();
  const { data } = await supabase.rpc('get_my_role');
  return data;
};
