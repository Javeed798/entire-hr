import { trpc } from '@/lib/trpc-client';

/**
 * Hook to get current user session with organizations
 */
export function useSession() {
  return trpc.auth.getSession.useQuery();
}

/**
 * Hook to check if user has organizations
 */
export function useUserOrganizations() {
  const { data: sessionData, isLoading, error } = useSession();
  
  const organizations = sessionData?.session?.user?.organizations || [];
  const hasOrganizations = organizations.length > 0;
  const primaryOrganization = organizations.find((org: any) => org.role === 'OWNER') || organizations[0];
  
  return {
    organizations,
    hasOrganizations,
    primaryOrganization,
    isLoading,
    error,
    user: sessionData?.session?.user,
  };
}
