import { useRouter } from 'next/navigation';
import { trpc } from '@/lib/trpc-client';

export function useAuth() {
  const router = useRouter();

  // Use tRPC directly - no service layer needed!
  const { data: sessionData, isLoading: sessionLoading } = trpc.auth.getSession.useQuery();
  const loginMutation = trpc.auth.login.useMutation();
  const logoutMutation = trpc.auth.logout.useMutation();

  const user = sessionData?.session?.user || null;
  const isAuthenticated = !!user;
  const isLoading = sessionLoading;

  const login = async (email: string, password: string) => {
    try {
      const result = await loginMutation.mutateAsync({ email, password });
      if (result.success) {
        // tRPC will automatically refetch the session
        // No need for manual state management!
      }
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await logoutMutation.mutateAsync();
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
      router.push('/login');
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };
}