import type { Session, User } from '@supabase/supabase-js';
import z from 'zod';
import { api } from '..';

const baseRegisterSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export type RegisterParams = z.infer<typeof baseRegisterSchema>;

export type RegisterResult = {
  data: {
    user: User | null;
    session: Session | null;
  } | null;
  error: Error | null;
};

export const register = async (body: RegisterParams): Promise<RegisterResult> => {
  const supabase = useSupabase();

  const { data: parsed, error: parseError } = baseRegisterSchema.safeParse(body);

  if (parseError) return { data: null, error: parseError };

  const checkEmailExists = await api.auth.exists({ check_email: parsed.email });

  if (!checkEmailExists)
    return {
      data: null,
      error: { name: 'AuthError', message: 'Toegang geweigerd, contacteer een bevoegd persoon.' },
    };

  const { data, error } = await supabase.auth.signUp(parsed);

  if (error) return { data: null, error: error };

  return { data, error };
};
