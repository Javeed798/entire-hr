import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSession, signIn, signUp, signOut } from '@/hooks/use-auth';
import { apiClient } from '@/lib/api-client';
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

// Query Keys
export const authKeys = {
  all: ['auth'] as const,
  session: () => [...authKeys.all, 'session'] as const,
  profile: () => [...authKeys.all, 'profile'] as const,
};

// Hooks
export function useAuthSession() {
  const { data: session, isPending, error } = useSession();
  
  return {
    user: session?.user,
    isAuthenticated: !!session?.user,
    isLoading: isPending,
    error,
  };
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      console.log("Making API call to login endpoint with credentials:", credentials);
      
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(credentials),
        });

        console.log("Login API response status:", response.status);
        
        if (!response.ok) {
          const errorData = await response.json();
          console.error("Login API error:", errorData);
          throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log("Login API response data:", result);
        
        if (result.error) {
          throw new Error(result.error);
        }
        
        if (result.success && result.user) {
          console.log("Login successful, user:", result.user);
          // Set auth token for API calls
          apiClient.setAuthToken('better-auth-session');
          return result.user;
        }
        
        throw new Error('Login failed - no user data returned');
      } catch (error) {
        console.error("Login API call failed:", error);
        throw error;
      }
    },
    onSuccess: (user) => {
      console.log("Login mutation successful, user:", user);
      // Update auth cache
      queryClient.setQueryData(authKeys.session(), { user });
      queryClient.setQueryData(authKeys.profile(), user);
      
      toast.success('Welcome back!');
    },
    onError: (error: Error) => {
      console.error("Login mutation error:", error);
      toast.error(error.message || 'Login failed');
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: RegisterData) => {
      const response = await apiClient.post('/api/auth/register', {
        email: data.email,
        password: data.password,
        name: data.name,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        dateOfBirth: data.dateOfBirth,
        gender: data.gender,
      });
      
      if (response.data.error) {
        throw new Error(response.data.error);
      }
      
      // Set auth token for API calls
      apiClient.setAuthToken('better-auth-session');
      return response.data.user;
    },
    onSuccess: (user) => {
      // Update auth cache
      queryClient.setQueryData(authKeys.session(), { user });
      queryClient.setQueryData(authKeys.profile(), user);
      
      toast.success('Account created successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Registration failed');
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await signOut();
      apiClient.clearAuthToken();
    },
    onSuccess: () => {
      // Clear all auth-related cache
      queryClient.removeQueries({ queryKey: authKeys.all });
      
      // Clear all other queries that might be user-specific
      queryClient.clear();
      
      toast.success('Logged out successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Logout failed');
    },
  });
}

export function useSocialLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ provider, callbackURL }: { provider: 'google' | 'github'; callbackURL?: string }) => {
      const result = await signIn.social({
        provider,
        callbackURL: callbackURL || '/dashboard',
      });
      
      if (result.error) {
        throw new Error(result.error.message);
      }
      
      if (result.data && 'user' in result.data) {
        // Set auth token for API calls
        apiClient.setAuthToken('better-auth-session');
        return result.data.user;
      }
      
      throw new Error(`${provider} login failed`);
    },
    onSuccess: (user, { provider }) => {
      // Update auth cache
      queryClient.setQueryData(authKeys.session(), { user });
      queryClient.setQueryData(authKeys.profile(), user);
      
      toast.success(`Logged in with ${provider}!`);
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Social login failed');
    },
  });
}
