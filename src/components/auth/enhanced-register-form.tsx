"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Building2, 
  Users, 
  Shield, 
  CheckCircle2, 
  Mail,
  Phone,
  Calendar,
  User,
  Lock
} from "lucide-react";
import { toast } from "sonner";
import { useRegister } from "@/hooks/trpc/use-auth";

const registerSchema = z.object({
  // Basic Information
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  
  // Personal Information
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  
  // Terms and Conditions
  acceptTerms: z.boolean().refine(val => val === true, "You must accept the terms and conditions"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function EnhancedRegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      gender: "PREFER_NOT_TO_SAY",
      acceptTerms: false,
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      await registerMutation.mutateAsync({
        email: data.email,
        password: data.password,
        name: `${data.firstName} ${data.lastName}`,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        dateOfBirth: data.dateOfBirth,
        gender: data.gender as "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY" | undefined,
      });
      
      // Store email and name for verification page
      localStorage.setItem('pendingEmail', data.email);
      localStorage.setItem('pendingUserName', `${data.firstName} ${data.lastName}`);
      
      // Clear the form after successful registration
      reset();
      
      toast.success("Account created successfully! Please check your email for verification.");
      router.push("/verify-email");
    } catch (error: any) {
      toast.error(error.message || "Failed to create account");
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: Building2,
      title: "Complete HR Management",
      description: "Manage employees, payroll, and benefits in one platform"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Connect with your team and streamline workflows"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security with SOC 2 compliance"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="flex min-h-screen">
        {/* Left Side - Simplified */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#402530] to-[#502D3C] p-12 flex-col justify-center items-center">
          <div className="max-w-md text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-8 backdrop-blur-sm">
              <Building2 className="h-8 w-8 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
              Join the future of HR
            </h1>
            
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Transform your workforce management with our comprehensive HR platform
            </p>

            <div className="inline-flex items-center gap-8 text-white/70 text-sm">
              <div>
                <div className="text-2xl font-bold text-white mb-1">3,000+</div>
                <div>Companies</div>
              </div>
              <div className="h-12 w-px bg-white/20"></div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">500K+</div>
                <div>Employees</div>
              </div>
              <div className="h-12 w-px bg-white/20"></div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">150+</div>
                <div>Countries</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Compact Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-[#402530] rounded-lg flex items-center justify-center">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Entire</span>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Create your account</h2>
              <p className="text-gray-600">Join thousands of companies using Entire</p>
            </div>

            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="">
                <CardTitle className="text-xl">Sign Up</CardTitle>
                <CardDescription>
                  Create your account to get started
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
                  {/* Basic Information */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-sm font-medium">
                        First Name *
                      </Label>
                      <Input
                        id="firstName"
                        {...register("firstName")}
                        className={`h-10 ${errors.firstName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        style={{ borderRadius: '0' }}
                        placeholder="John"
                      />
                      {errors.firstName && (
                        <p className="text-xs text-red-500 mt-1.5">{errors.firstName.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-sm font-medium">
                        Last Name *
                      </Label>
                      <Input
                        id="lastName"
                        {...register("lastName")}
                        className={`h-10 ${errors.lastName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        style={{ borderRadius: '0' }}
                        placeholder="Doe"
                      />
                      {errors.lastName && (
                        <p className="text-xs text-red-500 mt-1.5">{errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 mt-3">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Email Address *
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        {...register("email")}
                        className={`pl-10 h-10 ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        style={{ borderRadius: '0' }}
                        placeholder="john.doe@company.com"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1.5">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2 mt-3">
                    <Label htmlFor="phone" className="text-sm font-medium">
                      Phone Number *
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="phone"
                        type="tel"
                        {...register("phone")}
                        className={`pl-10 h-10 ${errors.phone ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        style={{ borderRadius: '0' }}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-xs text-red-500 mt-1.5">{errors.phone.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium">
                        Password *
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="password"
                          type="password"
                          {...register("password")}
                          className={`pl-10 h-10 ${errors.password ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                          style={{ borderRadius: '0' }}
                          placeholder="Password"
                        />
                      </div>
                      {errors.password && (
                        <p className="text-xs text-red-500 mt-1.5">{errors.password.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium">
                        Confirm Password *
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="confirmPassword"
                          type="password"
                          {...register("confirmPassword")}
                          className={`pl-10 h-10 ${errors.confirmPassword ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                          style={{ borderRadius: '0' }}
                          placeholder="Confirm password"
                        />
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-xs text-red-500 mt-1.5">{errors.confirmPassword.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth" className="text-sm font-medium">
                        Date of Birth
                      </Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="dateOfBirth"
                          type="date"
                          {...register("dateOfBirth")}
                          className="pl-10 h-10"
                          style={{ borderRadius: '0' }}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gender" className="text-sm font-medium">
                        Gender
                      </Label>
                      <Select onValueChange={(value) => setValue("gender", value)}>
                        <SelectTrigger className="h-10" style={{ borderRadius: '0' }}>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MALE">Male</SelectItem>
                          <SelectItem value="FEMALE">Female</SelectItem>
                          <SelectItem value="OTHER">Other</SelectItem>
                          <SelectItem value="PREFER_NOT_TO_SAY">Prefer not to say</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="flex items-start gap-3 pt-1">
                    <Checkbox
                      id="acceptTerms"
                      checked={watch("acceptTerms")}
                      onCheckedChange={(checked) => {
                        setValue("acceptTerms", checked === true);
                      }}
                      className="border-black"
                    />
                    <div className="space-y-1">
                      <Label htmlFor="acceptTerms" className="text-sm cursor-pointer">
                        I agree to the{" "}
                        <a href="#" className="text-[#402530] hover:text-[#502D3C] font-medium">
                          Terms of Service
                        </a>{" "}
                        and{" "}
                        <a href="#" className="text-[#402530] hover:text-[#502D3C] font-medium">
                          Privacy Policy
                        </a>
                      </Label>
                      {errors.acceptTerms && (
                        <p className="text-xs text-red-500">{errors.acceptTerms.message}</p>
                      )}
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-10 mt-6" 
                    disabled={isLoading}
                    style={{ borderRadius: '0' }}
                  >
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <a 
                  href="/login" 
                  className="text-[#402530] hover:text-[#502D3C] font-semibold"
                >
                  Sign in
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}