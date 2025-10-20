import { router } from '../trpc';
import { testRouter } from './test';
import { authRouter } from './auth';
import { usersRouter } from './users';
import { organizationsRouter } from './organizations';

export const appRouter = router({
  test: testRouter,
  auth: authRouter,
  users: usersRouter,
  organizations: organizationsRouter,
});

export type AppRouter = typeof appRouter;
