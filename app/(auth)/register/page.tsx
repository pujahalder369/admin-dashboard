"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, User, Mail, LockKeyhole } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import {
  RegisterFormData,
  registerSchema,
} from "@/components/schemas/registerSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const RegisterPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfPassword, setShowConfPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    if (data.email && data.password && data.name) {
      localStorage.setItem("adminLoggedIn", "true");
      toast.success("Login Successful!", {
        description: "Welcome back to Admin Dashboard.",
      });
      router.replace("/login");
    } else {
      toast.success("Account Created Successfully!", {
        description: "Your account has been created successfully.",
      });
    }
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat px-4"
      style={{
        backgroundImage: "url('/images/login-banner.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 w-full max-w-md">
        <Card className="w-full max-w-xl shadow-lg ring-0 bg-white/60 p-5">
          <CardHeader className="space-y-2 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-700/50 text-white">
              <User size={24} />
            </div>
            <CardTitle className="text-2xl font-bold">
              Create an Account
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="relative">
                <User className="absolute left-0 top-3 h-5 w-5 text-gray-600" />
                <Input
                  type="text"
                  {...register("name")}
                  placeholder="Enter your name"
                  className="pl-8 h-10 border-gray-500 focus:outline-none focus-visible:ring-0 border-0 border-b rounded-none"
                  required
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div className="relative">
                <Mail className="absolute left-0 top-3 h-5 w-5 text-gray-600" />
                <Input
                  type="email"
                  {...register("email")}
                  placeholder="admin@example.com"
                  className="pl-8 h-10 border-gray-500 focus:outline-none focus-visible:ring-0 border-0 border-b rounded-none"
                  required
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="relative">
                <LockKeyhole className="absolute left-0 top-2.5 h-5 w-5 text-gray-600" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  placeholder="Create a password"
                  className="pl-8 pr-10 h-10 border-gray-500 focus:outline-none focus-visible:ring-0 border-0 border-b rounded-none"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 text-gray-500"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
              <div className="relative">
                <LockKeyhole className="absolute left-0 top-2.5 h-5 w-5 text-gray-600" />
                <Input
                  id="confirmPassword"
                  {...register("confPassword")}
                  type={showConfPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  className="pl-8 pr-10 h-10 border-gray-500 focus:outline-none focus-visible:ring-0 border-0 border-b rounded-none"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowConfPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 text-gray-500"
                  aria-label={
                    showConfPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
                {errors.confPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.confPassword.message}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white hover:bg-blue-700 py-5 cursor-pointer mt-3"
              >
                {isSubmitting ? "Creating Account..." : " Create Account"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center border-0 pt-0 pb-6">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-blue-600 hover:underline"
              >
                Login
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;
