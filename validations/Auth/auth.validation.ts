import * as z from "zod";
import { ROLES } from "@/constants/roles";

export const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one digit")
      .regex(/[^a-zA-Z0-9]/, "Password must contain at least one non-alphanumeric character"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    role: z.enum([ROLES.USER, ROLES.AUTHOR]),
    bio: z.string().optional(),
    avatar: z
      .custom<FileList>()
      .optional()
      .refine(
        (files) => !files || files.length === 0 || (files[0] && files[0].type.startsWith("image/")),
        "Avatar must be an image file"
      ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
