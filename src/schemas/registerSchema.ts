import { z } from "zod";

const passwordSchema = z.string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[\W_]/, "Password must contain at least one special character");

export const registerSchema = z.object({
  name: z.string()
    .min(3, "Name must be at least 3 characters")
    .transform(val => val.trim()), 
  email: z.string()
    .email("Invalid email address")
    .transform(val => val.trim().toLowerCase()), 
  password: passwordSchema,
  confirmPassword: z.string(),
})
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
