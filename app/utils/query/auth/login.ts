import type { Session, User, WeakPassword } from '@supabase/supabase-js';
import z from 'zod';

const baseLoginSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export type LoginParams = z.infer<typeof baseLoginSchema>;

export type LoginResult = {
  data: {
    user: User;
    session: Session;
    weakPassword?: WeakPassword;
  } | null;
  error: Error | null;
};

export const login = async (body: LoginParams): Promise<LoginResult> => {
  const supabase = useSupabase();

  const { data: parsed, error: parseError } = baseLoginSchema.safeParse(body);

  if (parseError) return { data: null, error: parseError };

  const { data, error } = await supabase.auth.signInWithPassword(parsed);

  if (error) return { data: null, error: error };

  return { data, error };
};
