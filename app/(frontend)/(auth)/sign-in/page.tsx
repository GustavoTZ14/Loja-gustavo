"use client";
import { useState } from "react";
import { authClient } from "@/app/(backend)/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function Page() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [erro, setErro] = useState<string>("");

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const router = useRouter();

    const { error } = await authClient.signIn.email({ email, password });

    if (error) {
      setErro("email e senha invalidos")
    }

    router.push('/usuario')
  }
  return (
    <section className="min-h-screen flex justify-center items-center">
      <article className="w-120 outline-1 outline-gray-300 rounded-xl p-10 bg-[#f5f5f5] shadow-xl">
        <div className='flex justify-center items-center w-full h-15 mb-10'>
          <Image src="/logo.png" alt='logo' width={150} height={150} />
        </div>
        <div>
          <form onSubmit={handleSubmit} className="grid gap-2 mb-10">
            <label htmlFor="email" className="font-bold text-base text-gray-500">Email</label>
            <input type="email" id="email" value={email} placeholder="Digite seu email" onChange={(e) => setEmail(e.target.value)} className="outline-1 outline-gray-300 rounded-md h-10 p-2 text-sm text-gray-700" />

            <label htmlFor="senha" className="font-bold text-base text-gray-500">Senha</label>
            <input type="password" id="senha" value={password} placeholder="Digite sua senha" onChange={(e) => setPassword(e.target.value)} className="outline-1 outline-gray-300 rounded-md h-10 p-2 text-sm text-gray-700" />
            <div>
              <span className="text-xs text-gray-500">Esqueceu sua senha? <Link href="/email-reset-password" className="text-blue-700 font-bold">Recriar senha</Link></span>
            </div>
            {/*menssagem de erro caso login errado */}
            <div className="text-red-700 text-xs">{erro}</div>

            <div className="w-full flex justify-center items-center">
              <button type="submit" className="bg-gray-700 hover:bg-gray-500 w-full rounded-md h-10 text-white cursor-pointer">
                Entrar
              </button>
            </div>
          </form>
          <div className="w-full text-center">
            <span className="text-sm text-gray-500">Não tenho uma conta!: <Link href="/sign-up" className="text-blue-700 font-bold">Criar conta</Link></span>
          </div>
        </div>
      </article>
    </section>
  )
}
