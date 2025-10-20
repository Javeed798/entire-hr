"use client";

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Mail, ArrowRight, Building2, Clock, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { trpcServer } from "@/lib/trpc-server";

const otpSchema = z.object({
  otp: z.string().min(6, "OTP must be 6 digits").max(6, "OTP must be 6 digits"),
});

type OTPFormData = z.infer<typeof otpSchema>;

function VerifyEmailContent() {
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [email, setEmail] = useState("");
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<OTPFormData>({
    resolver: zodResolver(otpSchema),
  });

  const otpValue = watch("otp");

  // Get email from URL params or localStorage
  useEffect(() => {
    const emailParam = searchParams.get('email');
    const storedEmail = localStorage.getItem('pendingEmail');
    const foundEmail = emailParam || storedEmail || '';
    
    if (foundEmail) {
      setEmail(foundEmail);
      setShowEmailInput(false);
    } else {
      setShowEmailInput(true);
    }
  }, [searchParams]);

  // Countdown timer for resend button
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleEmailSubmit = (inputEmail: string) => {
    if (inputEmail && inputEmail.includes('@')) {
      setEmail(inputEmail);
      setShowEmailInput(false);
      localStorage.setItem('pendingEmail', inputEmail);
    } else {
      toast.error("Please enter a valid email address");
    }
  };

  const onSubmit = async (data: OTPFormData) => {
    if (!email) {
      toast.error("Email not found. Please enter your email address.");
      setShowEmailInput(true);
      return;
    }

    setIsLoading(true);
    try {
      const response = await trpcServer.auth.verifyOtp.mutate({
        email,
        otp: data.otp,
      });

      if (response.success) {
        toast.success("Email verified successfully! Welcome to Entire!");
        localStorage.removeItem('pendingEmail');
        localStorage.removeItem('pendingUserName');
        router.push("/login");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to verify OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!email) {
      toast.error("Email not found. Please register again.");
      router.push("/register");
      return;
    }

    setIsResending(true);
    try {
      const response = await trpcServer.auth.sendOtp.mutate({
        email,
        name: localStorage.getItem('pendingUserName') || undefined,
      });

      if (response.success) {
        toast.success("OTP sent successfully!");
        setCountdown(60); // 60 seconds cooldown
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to resend OTP");
    } finally {
      setIsResending(false);
    }
  };

  const handleOtpChange = (value: string) => {
    // Auto-submit when 6 digits are entered
    if (value.length === 6) {
      setValue("otp", value);
      setTimeout(() => {
        handleSubmit(onSubmit)();
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="flex min-h-screen">
        {/* Left Side - Simplified */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#402530] to-[#502D3C] p-12 flex-col justify-center items-center">
          <div className="max-w-md text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-8 backdrop-blur-sm">
              <Mail className="h-8 w-8 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
              Check Your Email
            </h1>
            
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              We've sent a verification code to your email address. Enter the code to complete your registration.
            </p>

            <div className="inline-flex items-center gap-8 text-white/70 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>Secure Verification</span>
              </div>
              <div className="h-12 w-px bg-white/20"></div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>10 Min Expiry</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Verification Form */}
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
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Verify Your Email</h2>
              {showEmailInput ? (
                <div className="space-y-4">
                  <p className="text-gray-600">
                    We couldn't find your email address. Please enter it below to continue with verification.
                  </p>
                  <div className="space-y-2">
                    <Label htmlFor="emailInput" className="text-sm font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="emailInput"
                      type="email"
                      placeholder="Enter your email address"
                      className="h-10"
                      style={{ borderRadius: '0' }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleEmailSubmit(e.currentTarget.value);
                        }
                      }}
                    />
                    <Button
                      onClick={() => {
                        const input = document.getElementById('emailInput') as HTMLInputElement;
                        if (input) {
                          handleEmailSubmit(input.value);
                        }
                      }}
                      className="w-full h-10"
                      style={{ borderRadius: '0' }}
                    >
                      Continue with Email
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-gray-600">
                  Enter the 6-digit code sent to <strong>{email}</strong>
                </p>
              )}
            </div>

            {!showEmailInput && email && (
              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="">
                  <CardTitle className="text-xl">Email Verification</CardTitle>
                  <CardDescription>
                    Enter the verification code from your email
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
                    <div className="space-y-2">
                      <Label htmlFor="otp" className="text-sm font-medium">
                        Verification Code *
                      </Label>
                      <Input
                        id="otp"
                        type="text"
                        {...register("otp", {
                          onChange: (e) => handleOtpChange(e.target.value),
                        })}
                        className={`h-12 text-center text-2xl tracking-widest font-mono ${errors.otp ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        placeholder="000000"
                        maxLength={6}
                        style={{ borderRadius: '0' }}
                      />
                      {errors.otp && (
                        <p className="text-xs text-red-500 mt-1.5">{errors.otp.message}</p>
                      )}
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-10 mt-6" 
                      disabled={isLoading || otpValue?.length !== 6}
                      style={{ borderRadius: '0' }}
                    >
                      {isLoading ? "Verifying..." : "Verify Email"}
                      {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                    </Button>
                  </form>
                  
                  <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600 mb-3">
                      Didn't receive the code?
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={handleResendOTP} 
                      disabled={isResending || countdown > 0}
                      className="w-full h-10"
                      style={{ borderRadius: '0' }}
                    >
                      {isResending ? (
                        <>
                          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : countdown > 0 ? (
                        `Resend in ${countdown}s`
                      ) : (
                        "Resend Code"
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {showEmailInput ? (
                  <>
                    Don't have an account?{" "}
                    <a 
                      href="/register" 
                      className="text-[#402530] hover:text-[#502D3C] font-semibold"
                    >
                      Register here
                    </a>
                  </>
                ) : (
                  <>
                    Wrong email?{" "}
                    <button 
                      onClick={() => setShowEmailInput(true)}
                      className="text-[#402530] hover:text-[#502D3C] font-semibold"
                    >
                      Change email
                    </button>
                    {" or "}
                    <a 
                      href="/register" 
                      className="text-[#402530] hover:text-[#502D3C] font-semibold"
                    >
                      Register again
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}