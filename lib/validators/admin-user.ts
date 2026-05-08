import { z } from "zod";

export const adminUserUpdateSchema = z
  .object({
    role: z.enum(["customer", "admin"]).optional(),
    isActive: z.boolean().optional(),
    newPassword: z.string().min(8).max(128).optional(),
  })
  .refine(
    (value) =>
      value.role !== undefined ||
      value.isActive !== undefined ||
      value.newPassword !== undefined,
    {
      message: "At least one field is required.",
    },
  );
