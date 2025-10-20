'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { queryClient } from '@/lib/query-client';
import { trpc, trpcClient } from '@/lib/trpc-client';
import { ErrorBoundary } from '@/components/error-boundary';
import { AuthProvider } from '@/contexts/auth-context';

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Application Providers
 * 
 * Wraps the application with all necessary providers:
 * - Error boundary for error handling
 * - Theme provider for dark/light mode
 * - tRPC for type-safe API calls
 * - React Query for data fetching and caching
 * - Toast notifications
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <ErrorBoundary>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <trpc.Provider client={trpcClient} queryClient={queryClient}>
          <QueryClientProvider client={queryClient}>
            <AuthProvider>
              {children}
              {/* Toast system with queue management - prevents multiple toasts from appearing simultaneously */}
              <Toaster
                position="top-right"
                duration={4000}
                richColors
                closeButton
                expand={true}
              />
              {process.env.NODE_ENV === 'development' && (
                <ReactQueryDevtools initialIsOpen={false} />
              )}
            </AuthProvider>
          </QueryClientProvider>
        </trpc.Provider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}