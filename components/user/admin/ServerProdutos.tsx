"use server";
import { db } from "@/src/prisma/db";
import { productSchema } from "./schemas";

export async function criarProduto(input: unknown) {

  const data = productSchema.parse(input);

  await db.orm.public.Product.create({
    name: data.name,
    slug: data.slug,
    description: data.description,
    brand: data.brand,
    model: data.model,
    isFeatured: data.isFeatured,
    isBestSeller: data.isBestSeller,
    isNewArrival: data.isNewArrival,
    active: data.active,
    categoryId: data.categoryId,

    variants: (v) => v.create(data.variants),
    images: (v) => v.create(data.images),
  })
}
