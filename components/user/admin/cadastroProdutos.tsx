"use client";
import { db } from "@/src/prisma/db";
import { useState } from "react";

export default function Page(){
  const [nome, setNome] = useState<string>("");
  const [slug, setSlug] = useState<string>("");
  const [descricao, setDescricao] = useState<string>("");
  const [marca, setMarca] = useState<string>("");
  const [modelo, setModel] = useState<string>("");
  const [destaque, setDestaque] = useState<boolean>(false);
  const [maisVendidos, setMaisVendido] = useState<boolean>(false);
  const [novidade, setNovidade] = useState<boolean>(false);
  const [ativo, setAtivo] = useState<boolean>(true);
  const [categoriaId, setCategoriaId] = useState<number>(0);
  const [codigo, setCodigo] = useState<string>("");
  const [tamanho, setTamanho] = useState<string>("");
  const [cor, setCor] = useState<string>("");
  const [padrao, setPadrao] = useState<string>("");
  const [materialProduct, setMaterialProduct] = useState<string>("");
  const [dimencao, setDimencao] = useState<string>("");
  const [pecas, setPecas] = useState<number>(0);
  const [peso, setPeso] = useState<string>("");
  const [precoCusto, setPrecoCusto] = useState<string>("");
  const [precoVenda, setPrecoVenda] = useState<string>("");
  const [precoPromocao, setPrecoPromocao] = useState<string>("");
  const [quantidade, setQuantidade] = useState<number>(0);
  const [produtoId, setProdutoId] = useState<number>(0);
  const [enderecoImagem, setEnderecoImagem] = useState<string>("");
  const [nomeImagem, setNomeImagem] = useState<string>("");
  const [posicao, setPosicao] = useState<number>("");
  const [principal, setPrincipal] = useState<boolean>(false);
  const [produtoVariantId, setProdutoVariantId] = useState<number>(0);

  async function handlerSubmit(e: React.SubmitEvent){
    e.preventDefault();

    await db.orm.public.Product.create({
      name: nome,
      slug: slug,
      description: descricao,
      brand: marca,
      model: modelo,
      isFeatured: destaque,
      isBestSeller: maisVendidos,
      isNewArrival: novidade,
      active: ativo,
      categoryId: categoriaId,
      variants: (v) => v.create([{
        sku: codigo,
        size: tamanho,
        color: cor,
        pattern: padrao,
        material: materialProduct,
        dimensions: dimencao,
        pieces: pecas,
        weight: peso,
        costPrice: precoCusto,
        salePrice: precoVenda,
        promotionalPrice: precoPromocao,
        quantity: quantidade,
        active: ativo,
        productId: produtoId
      }]),
      images: (img) => img.create([{
        url: enderecoImagem,
        alt: nomeImagem,
        position: posicao,
        isMain: principal,
        productId: produtoId,
        product_variantId: produtoVariantId
      }])
    })
  }
  return(
    <section>
      <article>
        <div>
          <form onSubmit={handlerSubmit}>
            <label htmlFor="">Nome do produto</label>
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)}/>

            <button type="submit">Enviar</button>
          </form>
        </div>
      </article>
    </section>
  )
}