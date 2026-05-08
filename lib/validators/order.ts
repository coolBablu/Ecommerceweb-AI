import { z } from "zod";

export const orderCreateSchema = z.object({
  userId: z.string().optional(),
  products: z
    .array(
      z.object({
        productId: z.string().min(1),
        title: z.string().min(1),
        image: z.string().url(),
        quantity: z.number().int().min(1),
        price: z.number().nonnegative(),
      }),
    )
    .min(1),
  totalPrice: z.number().nonnegative(),
  paymentMethod: z.enum(["card", "upi", "cod"]),
  paymentReference: z.string().optional(),
  status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]).optional(),
  address: z.object({
    fullName: z.string().min(2),
    line1: z.string().min(3),
    line2: z.string().optional(),
    city: z.string().min(2),
    state: z.string().min(2),
    postalCode: z.string().min(3),
    country: z.string().min(2),
    phone: z.string().min(7),
  }),
  paymentStatus: z.enum(["pending", "paid", "failed", "refunded"]).optional(),
});

export const orderUpdateSchema = z.object({
  status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]).optional(),
  paymentStatus: z.enum(["pending", "paid", "failed", "refunded"]).optional(),
});
