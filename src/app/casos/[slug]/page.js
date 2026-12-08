import { notFound } from "next/navigation";
import { casosPublicados, buscarCasoPublicado } from "../../casos";
import ArtigoCaso, { temArtigo } from "../../conteudo-casos/artigo";

export const dynamicParams = false;
export function generateStaticParams() { return casosPublicados.filter((caso) => temArtigo(caso.id)).map((caso) => ({ slug: caso.id })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const caso = buscarCasoPublicado(slug);
  if (!caso || !temArtigo(slug)) return {};
  const url = `https://ronaldo-amorim.vercel.app/casos/${caso.id}/`;
  return { title: `${caso.tituloArtigo} | Ronaldo Amorim`, description: caso.resumo, alternates: { canonical: url }, openGraph: { title: caso.tituloArtigo, description: caso.resumo, url, type: "article" } };
}
export default async function PaginaCaso({ params }) {
  const { slug } = await params;
  const caso = buscarCasoPublicado(slug);
  if (!caso || !temArtigo(slug)) notFound();
  return <ArtigoCaso caso={caso} />;
}
