import { db } from "@/src/prisma/db";
import Image from "next/image";
import Link from "next/link";

export default async function Page() {
  "use cache";
  const produtos = await db.orm.public.Product.where({ isFeatured: true })
  .include("variants", (variant) => variant.select("costPrice", "salePrice"))
  .include("category")
  .all()

  return (
    <section className="p-10">
      <article className="grid grid-cols-5 gap-2">
        {produtos.map(({ id, name, variants, slug, category }) => {
          const {costPrice, salePrice} = variants[0] ?? {};
          const categoria = category.slug;

          return(
            <div key={id} className="outline-1 outline-gray-300 rounded-xl bg-[#f5f5f5] p-2 shadow-md">
              <Link href={`/${categoria}/${slug}`}>
                <div className="relative w-full h-80 bg-black/30 rounded-xl mb-2">
                  image
                </div>
                <div className="grid">
                  <h1 className="font-bold text-xl">{name}</h1>
                  <span className="text-sm italic line-through text-gray-500">{costPrice}</span>
                  <span className="text-xl text-gray-700 font-bold">{salePrice}</span>
                </div>
              </Link>
            </div>
          )
        })}
      </article>
    </section>
  )
}
