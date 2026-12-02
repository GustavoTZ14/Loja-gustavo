export const instant = false;

import { db } from "@/src/prisma/db";

type Props = {
  params: Promise<{
    category: string;
    slug: string;
  }>;
};

export default async function Page({ params }: Props) {
  "use cache";

  const { slug } = await params;

  const products = await db.orm.public.Product
    .where({
      slug: slug,
      active: true,
    })
    .include("category")
    .include("variants")
    .include("images")
    .all();

  const product = products[0].category;

  return (
    <section>
      <h1>{product.name}</h1>
    </section>
  );
}