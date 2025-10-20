import { router, publicProcedure } from '../trpc';

export const testRouter = router({
  hello: publicProcedure
    .query(() => {
      return { message: 'Hello from tRPC!' };
    }),
    
  test: publicProcedure
    .query(() => {
      return { message: 'tRPC is working!' };
    }),
});
