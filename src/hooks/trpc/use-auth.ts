import { trpc } from '@/lib/trpc-client';
import { toast } from 'sonner';

// Types
export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  image?: string;
  role: 'ADMIN' | 'HR' | 'EMPLOYEE' | 'USER';
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  dateOfBirth?: Date;
  gender?: string;
}

// Auth hooks using tRPC
export function useAuthSession() {
  const { data: sessionData, isPending, error } = trpc.auth.getSession.useQuery();

  const user = sessionData?.session?.user;
  return {
    user,
    isAuthenticated: !!user,
    isLoading: isPending,
    error,
  };
}

export function useLogin() {
  const utils = trpc.useUtils();

  return trpc.auth.login.useMutation({
    onSuccess: (data: any) => {
      // Invalidate and refetch session
      utils.auth.getSession.invalidate();
      
      toast.success('Welcome back!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Login failed');
    },
  });
}

export function useRegister() {
  const utils = trpc.useUtils();

  return trpc.auth.register.useMutation({
    onSuccess: (data: any) => {
      // Invalidate and refetch session
      utils.auth.getSession.invalidate();
      
      toast.success('Account created successfully!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Registration failed');
    },
  });
}

export function useVerifyOtp() {
  const utils = trpc.useUtils();

  return trpc.auth.verifyOtp.useMutation({
    onSuccess: (data: any) => {
      // Invalidate and refetch session
      utils.auth.getSession.invalidate();
      
      toast.success('Email verified successfully!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'OTP verification failed');
    },
  });
}

export function useLogout() {
  const utils = trpc.useUtils();

  return trpc.auth.logout.useMutation({
    onSuccess: () => {
      // Clear all auth-related cache
      utils.auth.getSession.invalidate();
      
      // Clear all other queries that might be user-specific
      utils.invalidate();
      
      toast.success('Logged out successfully');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Logout failed');
    },
  });
}
