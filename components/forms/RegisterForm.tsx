"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { Mail, Lock, User, FileText, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { InputWithIcon } from "@/components/ui/input-with-icon";
import { Input } from "@/components/ui/input";
import { appToast } from "@/lib/toast";
import { authService } from "@/services/auth.service";
import { ApiResponse } from "@/types/Common/api.type";
import { TabSwitcher } from "@/components/ui/tab-switcher";
import { registerSchema, RegisterFormData } from "@/validations/Auth/auth.validation";
import { ROLES, ROLE_OPTIONS } from "@/constants/roles";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setCredentials, setLoading } from "@/redux/slices/authSlice";

export default function RegisterForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((state) => state.auth.isLoading);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: ROLES.USER,
      bio: "",
    },
  });

  const selectedRole = watch("role");

  const onSubmit = async (data: RegisterFormData) => {
    dispatch(setLoading(true));
    try {
      const avatarFile = data.avatar && data.avatar.length > 0 ? data.avatar[0] : null;
      const formData = {
        FirstName: data.firstName,
        LastName: data.lastName,
        Email: data.email,
        Password: data.password,
        ConfirmPassword: data.confirmPassword,
        Role: data.role,
        Bio: data.bio || "",
        Avatar: avatarFile,
      };

      const res = await authService.register(formData);

      if (res.success || res.statusCode === 200 || res.statusCode === 201) {
        dispatch(
          setCredentials({
            user: res.data,
            token: res.data.token,
          })
        );
        appToast.success(res.message || "Account registered successfully!");
        router.push("/");
      } else {
        appToast.error(res.message || "Registration failed.");
      }
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "An unexpected error occurred during registration.";
      appToast.error(errorMessage);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="w-full max-w-lg space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Create an account</h1>
        <p className="text-sm text-muted-foreground">
          Enter your details below to create your account
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="firstName">First Name</Label>
            <InputWithIcon
              id="firstName"
              placeholder="John"
              leftIcon={<User className="h-4 w-4" />}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="text-xs text-destructive">{errors.firstName.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="lastName">Last Name</Label>
            <InputWithIcon
              id="lastName"
              placeholder="Doe"
              leftIcon={<User className="h-4 w-4" />}
              {...register("lastName")}
            />
            {errors.lastName && (
              <p className="text-xs text-destructive">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            <Label>Role</Label>
            <TabSwitcher
              options={ROLE_OPTIONS}
              value={selectedRole}
              onChange={(newRole) => setValue("role", newRole, { shouldValidate: true })}
            />
            {errors.role && (
              <p className="text-xs text-destructive">{errors.role.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <InputWithIcon
              id="confirmPassword"
              type="password"
              placeholder="Confirm password"
              leftIcon={<Lock className="h-4 w-4" />}
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="avatar">Avatar</Label>
            <Input
              id="avatar"
              type="file"
              accept="image/*"
              {...register("avatar")}
            />
            {errors.avatar && (
              <p className="text-xs text-destructive">{errors.avatar.message as string}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="bio">Bio</Label>
            <InputWithIcon
              id="bio"
              placeholder="Short bio"
              leftIcon={<FileText className="h-4 w-4" />}
              {...register("bio")}
            />
            {errors.bio && (
              <p className="text-xs text-destructive">{errors.bio.message}</p>
            )}
          </div>
        </div>

        <Button type="submit" className="w-full cursor-pointer" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Registering...
            </>
          ) : (
            "Register"
          )}
        </Button>
      </form>

      <div className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}
