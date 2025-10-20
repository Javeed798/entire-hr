import { trpc } from '@/lib/trpc-client';
import { toast } from 'sonner';

// Organization hooks using tRPC
export function useOrganizations(pagination?: { page: number; limit: number }) {
  return trpc.organizations.getAll.useQuery(
    pagination || { page: 1, limit: 10 },
    {
      enabled: true,
    }
  );
}

export function useOrganizationById(id: string) {
  return trpc.organizations.getById.useQuery(
    { id },
    {
      enabled: !!id,
    }
  );
}

export function useMyOrganizations() {
  return trpc.organizations.getMyOrganizations.useQuery();
}

export function useCreateOrganization() {
  const utils = trpc.useUtils();

  return trpc.organizations.create.useMutation({
    onSuccess: (data) => {
      // Invalidate organization queries
      utils.organizations.getAll.invalidate();
      utils.organizations.getMyOrganizations.invalidate();
      
      toast.success('Organization created successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to create organization');
    },
  });
}

export function useUpdateOrganization() {
  const utils = trpc.useUtils();

  return trpc.organizations.update.useMutation({
    onSuccess: (data) => {
      // Invalidate organization queries
      utils.organizations.getAll.invalidate();
      utils.organizations.getById.invalidate({ id: data.id });
      utils.organizations.getMyOrganizations.invalidate();
      
      toast.success('Organization updated successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to update organization');
    },
  });
}

export function useDeleteOrganization() {
  const utils = trpc.useUtils();

  return trpc.organizations.delete.useMutation({
    onSuccess: () => {
      // Invalidate organization queries
      utils.organizations.getAll.invalidate();
      utils.organizations.getMyOrganizations.invalidate();
      
      toast.success('Organization deleted successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to delete organization');
    },
  });
}

export function useAddMemberToOrganization() {
  const utils = trpc.useUtils();

  return trpc.organizations.addMember.useMutation({
    onSuccess: (data) => {
      // Invalidate organization queries
      utils.organizations.getById.invalidate({ id: data.organizationId });
      utils.organizations.getAll.invalidate();
      
      toast.success('Member added successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to add member');
    },
  });
}

export function useRemoveMemberFromOrganization() {
  const utils = trpc.useUtils();

  return trpc.organizations.removeMember.useMutation({
    onSuccess: (data) => {
      // Invalidate organization queries
      utils.organizations.getAll.invalidate();
      utils.organizations.getMyOrganizations.invalidate();
      
      toast.success('Member removed successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to remove member');
    },
  });
}
