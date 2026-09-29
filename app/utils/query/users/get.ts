export type User = {
  id: string;
  user_id?: string;
  role: string;
  naam: string;
  voornaam: string;
  email: string;
  created_at: string;
  updated_at: string;
};

export type Users = User[];
export type UserResponse = User;

export const get = async (uuid?: string): Promise<Users> => {
  const supabase = useSupabase();

  const { data } = await supabase
    .from('Users')
    .select('*')
    // .eq('user_id', uuid)
    .overrideTypes<UserResponse[], { merge: false }>();

  return data ?? [];
};
