"use client";
import { useState } from "react";
import { authClient } from "@/app/(backend)/lib/auth-client";
import { redirect } from "next/navigation";
import Image from "next/image";

export default function Page() {
  const [email, setEmail] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [erro, setErro] = useState<string>("");

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");

    const { error } = await authClient.signUp.email({
      email,
      password,
      name
    })

    if(error){
      setErro(error.message!);
      return;
    }

    redirect('/sign-in')
  }

  return (
    <section className="flex justify-center items-center min-h-screen">
      <article>
        <div className="outline-1 outline-gray-300 rounded-xl p-10 w-120 bg-[#f5f5f5] shadow-xl">
          <div className='flex justify-center items-center w-full h-15 mb-10'>
            <Image src="/logo.png" alt='logo' width={150} height={150} />
          </div>
          <form onSubmit={handleSubmit} className="grid gap-2">
            <label htmlFor="name" className="text-base text-gray-500 font-bold">Nome</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Digite seu nome"  className="outline-1 outline-gray-300 rounded-md p-2 text-gray-500 text-sm"/>

            <label htmlFor="email" className="text-base text-gray-500 font-bold">Email</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Digite seu email"  className="outline-1 outline-gray-300 rounded-md p-2 text-gray-500 text-sm" />

            <label htmlFor="senha" className="text-base text-gray-500 font-bold">Senha</label>
            <input type="password" id="senha" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Crie uma senha"  className="outline-1 outline-gray-300 rounded-md p-2 text-gray-500 text-sm"/>
            <div className="text-xs text-red-700 p-5">{erro}</div>
            <div>
              <button type="submit" className="bg-gray-700 hover:bg-gray-500 text-white w-full rounded-md h-10 cursor-pointer font-bold">Cadastrar-me</button>
            </div>
            <div className="text-center">
              <span className="text-sm text-gray-500">Já tenho uma conta: <span className="text-blue-700 font-bold"><a href="/sign-in">Entrar</a></span></span>
            </div>
          </form>
        </div>
      </article>
    </section>
  )
}
