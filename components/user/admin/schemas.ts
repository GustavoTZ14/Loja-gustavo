// src/schemas/product.ts
import { z } from "zod";

export const variantSchema = z.object({
  sku: z.string().min(1, {error: "pelo meno 1 caractere"}),
  size: z.string().optional(),
  color: z.string().optional(),
  pattern: z.string().optional(),
  material: z.string().optional(),
  dimensions: z.string().optional(),
  pieces: z.coerce.number().int().min(0),
  weight: z.coerce.number().min(0),
  costPrice: z.coerce.number().min(0),
  salePrice: z.coerce.number().min(0),
  promotionalPrice: z.coerce.number().min(0).optional(),
  quantity: z.coerce.number().int().min(0),
  active: z.boolean().default(true),
});

export const imageSchema = z.object({
  url: z.url(),
  alt: z.string().optional(),
  position: z.coerce.number().int().min(0),
  isMain: z.boolean().default(false),
});

export const productSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional(),
  brand: z.string().optional(),
  model: z.string().optional(),
  isFeatured: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isNewArrival: z.boolean().default(false),
  active: z.boolean().default(true),
  categoryId: z.coerce.number().int().positive(),
  variants: z.array(variantSchema).min(1),
  images: z.array(imageSchema),
});

export type ProductInput = z.infer<typeof productSchema>;
