"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/hooks/use-auth";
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
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (isPending) return;

    // If authentication is required but user is not authenticated
    if (requireAuth && !session?.user) {
      router.push(redirectTo);
      return;
    }

    // If user is authenticated but role is required
    if (session?.user && requireRole && requireRole.length > 0) {
      const userRole = (session.user as any).role;
      if (!userRole || !requireRole.includes(userRole)) {
        router.push("/unauthorized");
        return;
      }
    }

    // If user is authenticated but trying to access auth pages
    if (!requireAuth && session?.user) {
      router.push("/dashboard");
      return;
    }
  }, [session, isPending, requireAuth, requireRole, redirectTo, router]);

  // Show loading spinner while checking authentication
  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // If authentication is required but user is not authenticated, don't render children
  if (requireAuth && !session?.user) {
    return null;
  }

  // If user is authenticated but doesn't have required role, don't render children
  if (session?.user && requireRole && requireRole.length > 0) {
    const userRole = (session.user as any).role;
    if (!userRole || !requireRole.includes(userRole)) {
      return null;
    }
  }

  // If user is authenticated but trying to access auth pages, don't render children
  if (!requireAuth && session?.user) {
    return null;
  }

  return <>{children}</>;
}
