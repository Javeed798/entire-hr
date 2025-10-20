import EnhancedRegisterForm from '@/components/auth/enhanced-register-form';
import BetterAuthRouteGuard from '@/components/auth/better-auth-route-guard';

export default function RegisterPage() {
  return (
    <BetterAuthRouteGuard requireAuth={false}>
      <EnhancedRegisterForm />
    </BetterAuthRouteGuard>
  );
}
