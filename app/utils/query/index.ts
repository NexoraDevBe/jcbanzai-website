import { authRouter } from './auth';
import { membersRouter } from './members';
import { planningsRouter } from './plannings';
import { techniquesRouter } from './techniques';
import { trainersRouter } from './trainers';
import { usersRouter } from './users';

export const api = {
  auth: authRouter,
  members: membersRouter,
  plannings: planningsRouter,
  techniques: techniquesRouter,
  trainers: trainersRouter,
  users: usersRouter,
};
