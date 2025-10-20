import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { appRouter } from '@/lib/routers';
import { createTRPCContext } from '@/lib/trpc';

const handler = async (req: Request) => {
  try {
    return await fetchRequestHandler({
      endpoint: '/api/trpc',
      req,
      router: appRouter,
      createContext: createTRPCContext,
      onError: ({ path, error, type }) => {
        console.error(
          `❌ tRPC failed on ${type} ${path ?? '<no-path>'}: ${error.message}`
        );
        
        // Log more details in development
        if (process.env.NODE_ENV === 'development') {
          console.error('Full error:', error);
        }
      },
    });
  } catch (error) {
    console.error('tRPC handler error:', error);
    
    // Return a proper JSON error response
    return new Response(
      JSON.stringify({
        error: {
          message: 'Internal server error',
          code: 'INTERNAL_SERVER_ERROR',
        },
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
};

export { handler as GET, handler as POST };
