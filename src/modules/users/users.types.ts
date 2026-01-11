import { z } from "zod";

export const UserSchema = z.object({
  id: z.string().uuid(),
  username: z.string().min(3).max(30),
  email: z.string().email(),
  age: z.number().int().nonnegative(),
  phone: z.string().optional(),
  password: z.string().min(6),
  createdAt: z.date(),
  isActive: z.boolean(),
});

export type User = z.infer<typeof UserSchema>;