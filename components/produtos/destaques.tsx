import { db } from "@/src/prisma/db";
import Image from "next/image";

export default async function Page() {
  "use cache";
  const produtos = await db.orm.public.Product.where({ isFeatured: true }).all();
  const variants = await db.orm.public.ProductVariant.all();

  return (
    <section className="p-10">
      <article className="grid grid-cols-5 gap-2">
        {produtos.map(({ id, name }) => {
          const variantPrice = variants.filter((item) => item.productId === id)
          const price = variantPrice.map(item => item.salePrice);

          return(
            <div key={id} className="outline-1 outline-gray-300 rounded-xl bg-[#f5f5f5] p-2 shadow-md">
              <div className="relative w-full h-80 bg-black/30 rounded-xl mb-2">
                image
              </div>
              <div>
                <h1>{name}</h1>
                <span>{price}</span>
              </div>
            </div>
          )
        })}
      </article>
    </section>
  )
}
