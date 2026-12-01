import { db } from "@/src/prisma/db";
import { productSchema } from "./schemas";
import { auth } from "@/app/(backend)/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function criarProduto(input: unknown) {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session) {
    redirect("/sign-in")
  }

  const data = productSchema.parse(input);

  await db.orm.public.Product.create({
    name: data.name,

    variants: (v: any) => v.create(data.variants),
    images: (v: any) => v.create(data.images),
  })
}
