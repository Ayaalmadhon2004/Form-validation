// src/schemas/registerSchema.ts
import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").transform((val)=>val.trim()),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/,"Password must contain at least one uppercase letter")
  .regex(/[0-9]/,"Password must contain at least one number")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[\W_]/,"Password must contain at least one special character"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
