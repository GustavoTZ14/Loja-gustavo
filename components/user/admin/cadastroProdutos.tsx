"use client";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, type ProductInput } from "./schemas";
import { criarProduto } from "./ServerProdutos";

export default function Page() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      active: true,
      variants: [
        { sku: "", active: true } as any
      ], images: []
    },
  });

  const variants = useFieldArray({ control, name: "variants" });
  const images = useFieldArray({ control, name: "images" });

  return (
    <section>
      <article>
        <div className="min-h-screen">
          <form onSubmit={handleSubmit(async (data) => { await criarProduto(data) })} className="grid grid-cols-2 grid-rows-10 gap-5 max-h-screen">

            <div className="grid gap-2 outline-1 outline-gray-300 rounded-xl p-2 row-span-9 overflow-auto">
              <input {...register("name")} placeholder="Nome" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
              {errors.name && <span>{errors.name.message}</span>}

              <input {...register("slug")} placeholder="slug" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
              {errors.slug && <span>{errors.slug.message}</span>}

              <input {...register("description")} placeholder="Descrição" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
              {errors.description && <span>{errors.description.message}</span>}

              <input {...register("brand")} placeholder="Marca" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
              {errors.brand && <span>{errors.brand.message}</span>}

              <input {...register("model")} placeholder="Modelo" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
              {errors.model && <span>{errors.model.message}</span>}

              <div>
                <label htmlFor="">Destaque</label>
                <input {...register("isFeatured")} type="checkbox" />
                {errors.isFeatured && <span>{errors.isFeatured.message}</span>}
              </div>

              <div>
                <label htmlFor="">Mais vendidos</label>
                <input {...register("isBestSeller")} type="checkbox" />
                {errors.isBestSeller && <span>{errors.isBestSeller.message}</span>}
              </div>

              <div>
                <label htmlFor="">Novidade</label>
                <input {...register("isNewArrival")} type="checkbox" />
                {errors.isNewArrival && <span>{errors.isNewArrival.message}</span>}
              </div>

              <input {...register("categoryId")} placeholder="categoria ID" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
              {errors.categoryId && <span>{errors.categoryId.message}</span>}
            </div>

            <div className="outline-1 outline-gray-300 rounded-xl p-2 row-span-5 overflow-auto">
              {variants.fields.map((f, i) => (
                <div key={f.id} className="grid gap-2 outline-1 outline-gray-300 rounded-xl p-2 mb-2">
                  <input {...register(`variants.${i}.sku`)} placeholder="SKU" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
                  {errors.variants?.[i]?.sku && <span>{errors.variants?.[i]?.sku?.message}</span>}

                  <input {...register(`variants.${i}.salePrice`)} placeholder="Preço" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
                  <button type="button" onClick={() => variants.remove(i)}>Remover</button>
                </div>
              ))}
              <button type="button" onClick={() => variants.append({ sku: "" } as any)} className="bg-gray-700 text-white w-full rounded-xl h-10 cursor-pointer">
                + Variante
              </button>
            </div>

            <div className="outline-1 outline-gray-300 rounded-xl p-2 col-start-2 row-span-4 overflow-auto">
              {images.fields.map((f, i) => (
                <div key={f.id} className="grid gap-2 outline-1 outline-gray-300 rounded-xl p-2 mb-2">
                  <input {...register(`images.${i}.url`)} placeholder="url" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
                  <input {...register(`images.${i}.alt`)} placeholder="alt" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
                  <input {...register(`images.${i}.position`)} placeholder="position" className="outline-1 outline-gray-300 rounded-xl h-10 p-2" />
                  <div>
                    <input {...register(`images.${i}.isMain`)} placeholder="isMain" id="isMain" type="checkbox" />
                    <label htmlFor="isMain">É uma imagem principal</label>
                  </div>
                  <button type="button" onClick={() => images.remove(i)}>Remover</button>
                </div>
              ))}
              <button type="button" onClick={() => images.append({ url: "" } as any)} className="bg-gray-700 text-white w-full rounded-xl h-10 cursor-pointer">
                + Imagem
              </button>
            </div>

            <button type="submit" className="w-full bg-gray-700 text-white h-10 rounded-xl col-span-2 row-span-1">Enviar</button>
          </form>
        </div>
      </article>
    </section>
  )
}
