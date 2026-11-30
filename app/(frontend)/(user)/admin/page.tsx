"use client";
import { LayoutDashboard, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import CadastroProdutos from "@/components/user/admin/cadastroProdutos";

export default function Page() {
  const [product, setProduct] = useState<string>("");

  function produtos(){
    switch(product){
      case "cadastrar produtos":
        return <CadastroProdutos/>
      default:
        return <h1>Home</h1>
    }
  }

  return (
    <section className='grid grid-cols-5 p-4 gap-4'>
      <aside className='p-5 outline-1 outline-gray-300 rounded-xl bg-[#f5f5f5] shadow-md col-span-1 min-h-screen'>
        <div className='flex gap-2 p-2 items-center border-b border-gray-300 justify-center'>
          <LayoutDashboard size={17} />
          <h1 className='font-bold text-base'>Dashboard</h1>
        </div>
        <nav>
          <ul>
            <li>Inicio</li>
            <li>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden font-bold text-xl text-gray-600">
                  Produtos
                  <span className="transition-transform group-open:rotate-90">
                    <ChevronRight />
                  </span>
                </summary>
                <ul className='p-2'>
                  <li className='text-sm cursor-pointer' onClick={() => setProduct("cadastrar produtos")}>Cadastrar produtos</li>
                </ul>
              </details>
            </li>
          </ul>
        </nav>
      </aside>
      <article className='bg-[#f5f5f5] w-full col-span-4 outline-1 outline-gray-300 rounded-xl p-2 shadow-md'>
        {produtos()}
      </article>
    </section>
  )
}
