"use client";
import { authClient } from '@/app/(backend)/lib/auth-client';
import { Search, ShoppingCart, Bookmark } from 'lucide-react';
import { redirect } from 'next/navigation';
import Image from "next/image";
import Link from 'next/link';
import { useState } from 'react';

export default function Page() {
  const [hidden, setHidden] = useState(true);

  const { data: session } = authClient.useSession();
  const userName = session?.user.name;

  function Login() {
    if (!session) {
      redirect('/sign-in')
    }

    return redirect('/usuario')
  }

  function carrinho() {
    setHidden((previus) => !previus)
  }

  return (
    <header className='pt-5 pr-10 pb-5 pl-10'>
      <nav className='flex justify-between items-center'>
        <div className='flex gap-20 items-center'>
          <div className='w-50 h-15 relative'>
            <Image src="/logo.png" alt='logo' fill />
          </div>
          <ul className='flex gap-5 font-bold uppercase text-sm text-gray-500'>
            <Link href="cama">Cama</Link>
            <Link href="mesa">Mesa</Link>
            <Link href="banho">Banho</Link>
            <li>Kits</li>
            <li>Jogo</li>
          </ul>
        </div>
        <div className='hidden'>
          <form className='flex w-150 outline-1 outline-gray-300 rounded-4xl h-10'>
            <input type="text" className='w-full h-full text-sm text-gray-700 pl-4 outline-hidden' placeholder='O que você está buscando?' />
            <div className='w-10 pr-2 flex justify-center items-center'>
              <Search size={20} className='text-gray-400' />
            </div>
          </form>
        </div>
        <div className='flex items-center gap-5 text-gray-500 text-sm'>
          <div className='grid justify-center gap-2 items-center cursor-pointer' onClick={Login}>
            <span className='font-bold uppercase'>{session ? `Olá, ${userName}` : "Login"}</span>
          </div>
          <div className='flex gap-2 items-center'>
            <Bookmark size={20} />
          </div>
          <div className='flex gap-2 items-center relative cursor-pointer' onClick={carrinho}>
            <ShoppingCart size={20}/>
            <div className='bg-white rounded-full h-4 w-6 hidden justify-center items-center text-xs absolute -bottom-4'>10</div>
            <div className={`${hidden ? "hidden" : "block"} absolute top-10 -right-10 w-100 outline-1 outline-gray-300 bg-[#f5f5f5] p-2 rounded-xl h-100 max-h-100 shadow-md z-10`}>
              carrinho
            </div>
          </div>
          <div className='flex items-center'>
            <Search size={20}/>
          </div>
        </div>
      </nav>
    </header >
  )
}
