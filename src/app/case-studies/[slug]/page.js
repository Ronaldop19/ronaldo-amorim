import { notFound } from "next/navigation";
import { casosPublicados, buscarCasoPublicado } from "../../casos";
import { ConteudoCaso } from "../../casos-de-atuacao";

export const dynamicParams = false;

export function generateStaticParams() {
  return casosPublicados.map((caso) => ({ slug: caso.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const caso = buscarCasoPublicado(slug);
  if (!caso) return {};
  const url = `https://ronaldo-amorim.vercel.app/case-studies/${caso.id}/`;
  return {
    title: `${caso.titulo} | Ronaldo Amorim`,
    description: caso.resumo,
    alternates: { canonical: url },
    openGraph: { title: caso.titulo, description: caso.resumo, url, type: "article" },
  };
}

export default async function PaginaCaso({ params }) {
  const { slug } = await params;
  const caso = buscarCasoPublicado(slug);
  if (!caso) notFound();

  return (
    <>
      <header className="header"><div className="container header-inner"><a className="brand" href="/" aria-label="Ronaldo Amorim, início">ra<span>.</span></a><a className="case-page-home" href="/#casos">Voltar aos casos</a></div></header>
      <main className="case-page container">
        <nav className="case-breadcrumb" aria-label="Navegação estrutural"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/#casos">Casos de atuação</a><span aria-hidden="true">/</span><span aria-current="page">{caso.titulo}</span></nav>
        <article>
          <header className="case-page-header"><p className="eyebrow">{caso.categoria} · {caso.tipo}</p><h1>{caso.titulo}<span>.</span></h1><p>{caso.resumo}</p><div className="tags">{caso.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></header>
          <ConteudoCaso caso={caso} />
        </article>
        <a className="case-page-return" href="/#casos">Voltar aos casos</a>
      </main>
      <footer><div className="container footer-inner"><span>© Ronaldo Amorim</span><a href="/">Página inicial</a></div></footer>
    </>
  );
}
