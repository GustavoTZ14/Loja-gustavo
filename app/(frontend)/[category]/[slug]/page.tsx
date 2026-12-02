export const instant = false;

import { db } from "@/src/prisma/db";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    category: string;
    slug: string;
  }>;
};

export default async function Page({ params }: Props) {
  "use cache";

  const { category, slug } = await params;

  const products = await db.orm.public.Product
    .where({
      slug: slug,
      active: true,
    })
    .include("category")
    .include("variants")
    .include("images")
    .all();

  const product = products[0];

  if (!product || product.category?.slug !== category) {
    notFound();
  }

  return (
    <section>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </section>
  );
}