import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { toast } from 'sonner';

// Types
export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  role: 'ADMIN' | 'HR' | 'EMPLOYEE' | 'USER';
  createdAt: string;
  updatedAt: string;
  profile?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    bio?: string;
    avatar?: string;
  };
  organizations: Array<{
    id: string;
    role: 'OWNER' | 'ADMIN' | 'MEMBER';
    organization: {
      id: string;
      name: string;
    };
  }>;
}

export interface UpdateUserData {
  role?: 'ADMIN' | 'HR' | 'EMPLOYEE' | 'USER';
}

// Query Keys
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: Record<string, any>) => [...userKeys.lists(), { filters }] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
};

// API Functions
const userApi = {
  getAll: (): Promise<User[]> => apiClient.get('/api/users'),
  getById: (id: string): Promise<User> => apiClient.get(`/api/users/${id}`),
  update: (id: string, data: UpdateUserData): Promise<User> => 
    apiClient.put(`/api/users/${id}`, data),
  delete: (id: string): Promise<void> => apiClient.delete(`/api/users/${id}`),
};

// Hooks
export function useUsers() {
  return useQuery({
    queryKey: userKeys.lists(),
    queryFn: userApi.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userApi.getById(id),
    enabled: !!id,
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserData }) => 
      userApi.update(id, data),
    onSuccess: (updatedUser, { id }) => {
      // Update the specific user in cache
      queryClient.setQueryData(userKeys.detail(id), updatedUser);
      
      // Update the users list
      queryClient.setQueryData(userKeys.lists(), (old: User[] | undefined) => {
        return old?.map(user => user.id === id ? updatedUser : user) || [];
      });
      
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      
      toast.success('User updated successfully!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update user');
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userApi.delete,
    onSuccess: (_, deletedId) => {
      // Remove from users list
      queryClient.setQueryData(userKeys.lists(), (old: User[] | undefined) => {
        return old?.filter(user => user.id !== deletedId) || [];
      });
      
      // Remove from individual user cache
      queryClient.removeQueries({ queryKey: userKeys.detail(deletedId) });
      
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      
      toast.success('User deleted successfully!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete user');
    },
  });
}
