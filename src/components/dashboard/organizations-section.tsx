"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, Plus, Users, Settings, Trash2 } from 'lucide-react';
import { useOrganizations, useCreateOrganization, useDeleteOrganization } from '@/hooks/trpc/use-organizations';
import { useState } from 'react';

/**
 * Organizations section component for managing organizations
 * Displays list of organizations with create/delete functionality
 */
export function OrganizationsSection() {
  const { data, isLoading: loading } = useOrganizations();
  const organizations = data?.organizations || [];
  const createOrganizationMutation = useCreateOrganization();
  const deleteOrganizationMutation = useDeleteOrganization();

  const handleCreateOrganization = async () => {
    try {
      await createOrganizationMutation.mutateAsync({
        name: `Organization ${organizations.length + 1}`,
        description: 'A new organization',
      });
    } catch (error) {
      // Error is handled in the hook
    }
  };

  const handleDeleteOrganization = async (id: string) => {
    if (confirm('Are you sure you want to delete this organization?')) {
      try {
        await deleteOrganizationMutation.mutateAsync({ id });
      } catch (error) {
        // Error is handled in the hook
      }
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building2 className="mr-2 h-5 w-5" />
            Organizations
          </CardTitle>
          <CardDescription>Loading organizations...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center">
              <Building2 className="mr-2 h-5 w-5" />
              Organizations
            </CardTitle>
            <CardDescription>
              Manage your organizations and teams
            </CardDescription>
          </div>
          <Button 
            onClick={handleCreateOrganization} 
            disabled={createOrganizationMutation.isPending}
          >
            <Plus className="mr-2 h-4 w-4" />
            {createOrganizationMutation.isPending ? 'Creating...' : 'Create Organization'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {organizations.length === 0 ? (
          <div className="text-center py-8">
            <Building2 className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-2 text-sm font-semibold text-gray-900">No organizations</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Get started by creating a new organization.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {organizations.map((org: any) => (
              <div key={org.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h3 className="font-semibold">{org.name}</h3>
                  <p className="text-sm text-muted-foreground">{org.description}</p>
                  <div className="flex items-center mt-2 space-x-2">
                    <Badge variant="secondary">
                      <Users className="mr-1 h-3 w-3" />
                      {org.members.length} members
                    </Badge>
                    <Badge variant="outline">
                      Created {new Date(org.createdAt).toLocaleDateString()}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleDeleteOrganization(org.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
