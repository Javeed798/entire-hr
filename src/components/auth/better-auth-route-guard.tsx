"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { Loader2 } from "lucide-react";

interface RouteGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireRole?: string[];
  redirectTo?: string;
}

export default function BetterAuthRouteGuard({
  children,
  requireAuth = true,
  requireRole,
  redirectTo = "/login",
}: RouteGuardProps) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    // If authentication is required but user is not authenticated
    if (requireAuth && !isAuthenticated) {
      router.push(redirectTo);
      return;
    }

    // If user is authenticated but role is required
    if (isAuthenticated && requireRole && requireRole.length > 0) {
      const userRole = user?.role;
      if (!userRole || !requireRole.includes(userRole)) {
        router.push("/unauthorized");
        return;
      }
    }

    // If user is authenticated but trying to access auth pages
    if (!requireAuth && isAuthenticated) {
      router.push("/dashboard");
      return;
    }
  }, [isAuthenticated, isLoading, user, requireAuth, requireRole, redirectTo, router]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // If authentication is required but user is not authenticated, don't render children
  if (requireAuth && !isAuthenticated) {
    return null;
  }

  // If user is authenticated but doesn't have required role, don't render children
  if (isAuthenticated && requireRole && requireRole.length > 0) {
    const userRole = user?.role;
    if (!userRole || !requireRole.includes(userRole)) {
      return null;
    }
  }

  // If user is authenticated but trying to access auth pages, don't render children
  if (!requireAuth && isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
