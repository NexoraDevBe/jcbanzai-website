import z from 'zod';

const baseExistsSchema = z.object({
  check_email: z.email(),
});

export type ExistsParams = z.infer<typeof baseExistsSchema>;

export const exists = async (body: ExistsParams): Promise<boolean> => {
  const supabase = useSupabase();

  const { data: parsed, error: parseError } = baseExistsSchema.safeParse(body);

  if (parseError) return false;

  const { data, error } = await supabase.rpc('check_email_exists', parsed);

  if (error) return false;
  if (!data) return false;

  return true;
};
