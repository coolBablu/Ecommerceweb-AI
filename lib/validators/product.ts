import { z } from "zod";

export const productCreateSchema = z.object({
  title: z.string().min(2).max(140),
  description: z.string().min(10),
  category: z.string().min(2),
  price: z.number().nonnegative(),
  images: z.array(z.string().url()).min(1),
  stock: z.number().int().nonnegative(),
  ratings: z.number().min(0).max(5).optional().default(0),
});

export const productUpdateSchema = productCreateSchema.partial();

export const productsQuerySchema = z.object({
  search: z.string().trim().min(1).max(120).optional(),
  category: z.string().regex(/^[0-9a-fA-F]{24}$/).optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  sortBy: z.enum(["createdAt", "price", "ratings", "title", "stock"]).optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(50).optional(),
});

export type ProductCreateInput = z.infer<typeof productCreateSchema>;
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>;
export type ProductsQueryInput = z.infer<typeof productsQuerySchema>;
