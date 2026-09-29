import { login } from './login';
import { register } from './register';
import { logout } from './logout';
import { user } from './user';
import { exists } from './exists';
import { role } from './role';

export const authRouter = {
  login,
  register,
  logout,
  user,
  exists,
  role,
};
