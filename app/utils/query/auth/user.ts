export const user = async () => {
  const supabase = useSupabase();

  const { data } = await supabase.auth.getUser();

  return data.user;
};
