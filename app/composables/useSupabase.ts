export const useSupabase = () => {
  return useNuxtApp().$supabase;
};
