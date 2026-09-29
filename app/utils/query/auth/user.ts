export const user = async () => {
  const supabase = useSupabase();

  const { data: userData } = await supabase.auth.getUser();

  return userData.user;
};
