import { z } from "zod";

export const testimonialCreateSchema = z.object({
  name: z.string().min(2).max(80),
  role: z.string().min(2).max(120),
  quote: z.string().min(12).max(500),
  rating: z.number().min(1).max(5),
  avatar: z.string().url(),
});

export const testimonialUpdateSchema = testimonialCreateSchema.partial();
