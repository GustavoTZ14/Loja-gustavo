import Image from "next/image";

export default function Page() {
  return (
    <section className="w-full h-150 pr-10 pl-10">
      <article className="w-full h-full relative m-auto">
        <Image src="/hero.png" alt="heroimage" fill className="rounded-xl"/>
      </article>
    </section>
  )
}
