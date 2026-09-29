export const logout = async (): Promise<void> => {
  const supabase = useSupabase();

  await supabase.auth.signOut();
  navigateTo('/dashboard/auth');
};
