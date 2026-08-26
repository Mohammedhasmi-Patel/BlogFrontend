"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { Mail, Lock, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { InputWithIcon } from "@/components/ui/input-with-icon";
import { appToast } from "@/lib/toast";
import { authService } from "@/services/auth.service";
import { ApiResponse } from "@/types/Common/api.type";
import { loginSchema, LoginFormData } from "@/validations/Auth/auth.validation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setCredentials, setLoading } from "@/redux/slices/authSlice";

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((state) => state.auth.isLoading);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    dispatch(setLoading(true));

    try {
      const formData = {
        Email: data.email,
        Password: data.password,
      };

      const res = await authService.login(formData);

      if (res.success || res.statusCode === 200) {
        dispatch(
          setCredentials({
            user: res.data,
            token: res.data.token,
          })
        );
        appToast.success(res.message || "Logged in successfully!");
        router.push("/");
      } else {
        appToast.error(res.message || "Login failed.");
      }
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "An unexpected error occurred during login.";
      appToast.error(errorMessage);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="w-full max-w-md space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-sm text-muted-foreground">
          Enter your credentials to access your account
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <InputWithIcon
            id="email"
            type="email"
            placeholder="john.doe@example.com"
            leftIcon={<Mail className="h-4 w-4" />}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <InputWithIcon
            id="password"
            type="password"
            placeholder="Enter password"
            leftIcon={<Lock className="h-4 w-4" />}
            {...register("password")}
          />
          {errors.password && (
            <p className="text-xs text-destructive">{errors.password.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full cursor-pointer" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : (
            "Sign In"
          )}
        </Button>
      </form>

      <div className="text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <Link href="/register" className="font-medium text-primary hover:underline">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
