export const instant = false;

import { db } from "@/src/prisma/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export default async function Page({ params }: Props) {
  "use cache";
  
  const { category } = await params;

  const [ categoria ] = await db.orm.public.Category
    .where({
      slug: category,
      active: true,
    })
    .include("products")
    .all();

  if(!categoria || !categoria.active) redirect("/");

  return (
    <section className="p-10">
      <section className="w-full h-150 mb-10">
        <article className="w-full h-full relative m-auto">
          <Image src="/hero.png" alt="heroimage" fill className="rounded-xl"/>
          <div className="absolute top-10 left-10 text-2xl">{category}</div>
        </article>
      </section>
      <article className="grid grid-cols-5 gap-4 min-h-screen">
        <aside className="col-span-1 outline-1 outline-gray-300 rounded-xl p-2">
          <div>
            <ul>
              <li></li>
            </ul>
          </div>
        </aside>
        <div className="grid grid-cols-4 col-span-4">
          {categoria.products.map((item) =>(
            <div key={item.id} className="outline-1 outline-gray-300 rounded-xl h-100">
              <Link href={`/${category}/${item.slug}`}>
                <h1>{item.name}</h1>
              </Link>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}