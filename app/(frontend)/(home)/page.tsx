import HeroImage from "@/components/home/heroImage";
import Categorias from "@/components/home/categorias";
import ProdutoDestaque from "@/components/produtos/destaques";

export default function Home() {
  return (
    <>
      <HeroImage />
      <Categorias />
      <ProdutoDestaque/>
    </>
  );
}
