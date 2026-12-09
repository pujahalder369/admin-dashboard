"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, User, Mail, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Register form submitted");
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
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <User className="absolute left-0 top-3 h-5 w-5 text-gray-600" />
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  className="pl-8 h-10 border-gray-500 focus:outline-none focus-visible:ring-0 border-0 border-b rounded-none"
                  required
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-0 top-3 h-5 w-5 text-gray-600" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="admin@example.com"
                  className="pl-8 h-10 border-gray-500 focus:outline-none focus-visible:ring-0 border-0 border-b rounded-none"
                  required
                />
              </div>
              <div className="relative">
                <LockKeyhole className="absolute left-0 top-2.5 h-5 w-5 text-gray-600" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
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
              </div>
              <div className="relative">
                <LockKeyhole className="absolute left-0 top-2.5 h-5 w-5 text-gray-600" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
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
              </div>

              <Button type="submit" className="w-full bg-blue-500 text-white py-4.5 cursor-pointer hover:bg-blue-600 transition duration-300 mt-3">
                Create Account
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
