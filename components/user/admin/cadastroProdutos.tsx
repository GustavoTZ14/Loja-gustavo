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
    formState: { errors, isSubmitting }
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
        <div>
          <form onSubmit={handleSubmit(async (data) => { await criarProduto(data) })}>
            <label htmlFor="">Nome do produto</label>
            <input {...register("name")} />
            {errors.name && <span>{errors.name.message}</span>}

            <button type="submit">Enviar</button>
          </form>
        </div>
      </article>
    </section>
  )
}
