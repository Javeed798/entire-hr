import { trpc } from '@/lib/trpc-client';
import { toast } from 'sonner';

// User hooks using tRPC
export function useUsers(pagination?: { page: number; limit: number }) {
  return trpc.users .getAll.useQuery(
    pagination || { page: 1, limit: 10 },
    {
      enabled: true,
    }
  );
}

export function useUserById(id: string) {
  return trpc.users.getById.useQuery(
    { id },
    {
      enabled: !!id,
    }
  );
}

export function useUserProfile() {
  return trpc.users.getProfile.useQuery();
}

export function useUpdateUser() {
  const utils = trpc.useUtils();

  return trpc.users.update.useMutation({
    onSuccess: (data) => {
      // Invalidate user queries
      utils.users.getById.invalidate({ id: data.id });
      utils.users.getProfile.invalidate();
      utils.users.getAll.invalidate();
      
      toast.success('User updated successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to update user');
    },
  });
}

export function useUpdateProfile() {
  const utils = trpc.useUtils();

  return trpc.users.updateProfile.useMutation({
    onSuccess: (data) => {
      // Invalidate profile queries
      utils.users.getProfile.invalidate();
      utils.users.getById.invalidate({ id: data.id });
      
      toast.success('Profile updated successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to update profile');
    },
  });
}

export function useDeleteUser() {
  const utils = trpc.useUtils();

  return trpc.users.delete.useMutation({
    onSuccess: () => {
      // Invalidate all user queries
      utils.users.getAll.invalidate();
      
      toast.success('User deleted successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to delete user');
    },
  });
}
