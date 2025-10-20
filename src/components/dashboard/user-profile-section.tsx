"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Edit,
  Shield
} from 'lucide-react';
import { useSession } from '@/hooks/use-auth';

/**
 * User profile section component for displaying user information
 * Shows user details from the session
 */
export function UserProfileSection() {
  const { data: session } = useSession();
  const user = session?.user;

  if (!user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Loading user information...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'destructive';
      case 'HR':
        return 'default';
      case 'EMPLOYEE':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile
            </CardTitle>
            <CardDescription>
              Your personal information and account details
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" style={{ borderRadius: '0' }}>
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">
                {user.name || `${(user as any).firstName || ''} ${(user as any).lastName || ''}`.trim() || 'User'}
              </h3>
              <div className="flex items-center gap-2">
                <Badge variant={getRoleBadgeVariant((user as any).role || 'USER')}>
                  {(user as any).role || 'USER'}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Shield className="h-3 w-3" />
                  Verified
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
            Contact Information
          </h4>
          
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{user.email}</span>
            </div>
            
            {(user as any).phone && (
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{(user as any).phone}</span>
              </div>
            )}
          </div>
        </div>

        {/* Personal Information */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
            Personal Information
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(user as any).firstName && (
              <div>
                <label className="text-xs text-muted-foreground">First Name</label>
                <p className="text-sm font-medium">{(user as any).firstName}</p>
              </div>
            )}
            
            {(user as any).lastName && (
              <div>
                <label className="text-xs text-muted-foreground">Last Name</label>
                <p className="text-sm font-medium">{(user as any).lastName}</p>
              </div>
            )}
            
            {(user as any).dateOfBirth && (
              <div>
                <label className="text-xs text-muted-foreground">Date of Birth</label>
                <p className="text-sm font-medium">
                  {new Date((user as any).dateOfBirth).toLocaleDateString()}
                </p>
              </div>
            )}
            
            {(user as any).gender && (
              <div>
                <label className="text-xs text-muted-foreground">Gender</label>
                <p className="text-sm font-medium capitalize">{(user as any).gender.toLowerCase()}</p>
              </div>
            )}
          </div>
        </div>

        {/* Account Information */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
            Account Information
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground">Member Since</label>
              <p className="text-sm font-medium">
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
            
            <div>
              <label className="text-xs text-muted-foreground">Last Updated</label>
              <p className="text-sm font-medium">
                {new Date(user.updatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
