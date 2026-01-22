// src/schemas/registerSchema.ts
import { z } from "zod"; // ⚠️ تأكدي من هذا import

export const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

// ⚠️ TypeScript type → export
export type RegisterFormData = z.infer<typeof registerSchema>;
