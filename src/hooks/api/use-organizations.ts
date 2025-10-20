import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { toast } from 'sonner';

// Types
export interface Organization {
  id: string;
  name: string;
  description?: string;
  logo?: string;
  createdAt: string;
  updatedAt: string;
  members: Array<{
    id: string;
    role: 'OWNER' | 'ADMIN' | 'MEMBER';
    user: {
      id: string;
      name: string;
      email: string;
    };
  }>;
}

export interface CreateOrganizationData {
  name: string;
  description?: string;
  logo?: string;
}

export interface UpdateOrganizationData {
  name?: string;
  description?: string;
  logo?: string;
}

// Query Keys
export const organizationKeys = {
  all: ['organizations'] as const,
  lists: () => [...organizationKeys.all, 'list'] as const,
  list: (filters: Record<string, any>) => [...organizationKeys.lists(), { filters }] as const,
  details: () => [...organizationKeys.all, 'detail'] as const,
  detail: (id: string) => [...organizationKeys.details(), id] as const,
};

// API Functions
const organizationApi = {
  getAll: (): Promise<Organization[]> => apiClient.get('/api/organizations'),
  getById: (id: string): Promise<Organization> => apiClient.get(`/api/organizations/${id}`),
  create: (data: CreateOrganizationData): Promise<Organization> => 
    apiClient.post('/api/organizations', data),
  update: (id: string, data: UpdateOrganizationData): Promise<Organization> => 
    apiClient.put(`/api/organizations/${id}`, data),
  delete: (id: string): Promise<void> => apiClient.delete(`/api/organizations/${id}`),
};

// Hooks
export function useOrganizations() {
  return useQuery({
    queryKey: organizationKeys.lists(),
    queryFn: organizationApi.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useOrganization(id: string) {
  return useQuery({
    queryKey: organizationKeys.detail(id),
    queryFn: () => organizationApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: organizationApi.create,
    onSuccess: (newOrganization) => {
      // Update the organizations list
      queryClient.setQueryData(organizationKeys.lists(), (old: Organization[] | undefined) => {
        return old ? [...old, newOrganization] : [newOrganization];
      });
      
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: organizationKeys.lists() });
      
      toast.success('Organization created successfully!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create organization');
    },
  });
}

export function useUpdateOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOrganizationData }) => 
      organizationApi.update(id, data),
    onSuccess: (updatedOrganization, { id }) => {
      // Update the specific organization in cache
      queryClient.setQueryData(organizationKeys.detail(id), updatedOrganization);
      
      // Update the organizations list
      queryClient.setQueryData(organizationKeys.lists(), (old: Organization[] | undefined) => {
        return old?.map(org => org.id === id ? updatedOrganization : org) || [];
      });
      
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: organizationKeys.lists() });
      
      toast.success('Organization updated successfully!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update organization');
    },
  });
}

export function useDeleteOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: organizationApi.delete,
    onSuccess: (_, deletedId) => {
      // Remove from organizations list
      queryClient.setQueryData(organizationKeys.lists(), (old: Organization[] | undefined) => {
        return old?.filter(org => org.id !== deletedId) || [];
      });
      
      // Remove from individual organization cache
      queryClient.removeQueries({ queryKey: organizationKeys.detail(deletedId) });
      
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: organizationKeys.lists() });
      
      toast.success('Organization deleted successfully!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete organization');
    },
  });
}
