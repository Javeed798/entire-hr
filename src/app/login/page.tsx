import EnhancedLoginForm from '@/components/auth/enhanced-login-form';
import BetterAuthRouteGuard from '@/components/auth/better-auth-route-guard';

export default function LoginPage() {
  return (
    <BetterAuthRouteGuard requireAuth={false}>
      <EnhancedLoginForm />
    </BetterAuthRouteGuard>
  );
}
