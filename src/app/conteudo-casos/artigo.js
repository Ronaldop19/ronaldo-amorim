import Fechamento, { topicos as topicosFechamento } from "./fechamento";
import Modelagem, { topicos as topicosModelagem } from "./modelagem";

const artigos = {
  "fechamento-assincrono": { Conteudo: Fechamento, topicos: topicosFechamento },
  "modelagem-regras-de-negocio": { Conteudo: Modelagem, topicos: topicosModelagem },
};

export function temArtigo(id) { return Boolean(artigos[id]); }

export default function ArtigoCaso({ caso }) {
  const { Conteudo, topicos } = artigos[caso.id];
  return <>
    <header className="header"><div className="container header-inner"><a className="brand" href="/" aria-label="Ronaldo Amorim, início">ra<span>.</span></a><a className="case-page-home" href="/#casos">Voltar aos casos</a></div></header>
    <main className="case-page container">
      <nav className="case-breadcrumb" aria-label="Navegação estrutural"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/#casos">Casos de atuação</a><span aria-hidden="true">/</span><span aria-current="page">{caso.titulo}</span></nav>
      <article>
        <header className="case-page-header"><p className="eyebrow">{caso.categoria} · {caso.tipo}</p><h1>{caso.tituloArtigo}<span>.</span></h1><p>{caso.subtitulo}</p><div className="tags">{caso.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></header>
        <div className="article-layout"><aside className="article-sidebar"><details className="article-toc" open><summary>SUMÁRIO</summary><nav aria-label="Sumário do caso">{topicos.map(([id, titulo]) => <a key={id} href={`#${id}`}>{titulo}</a>)}</nav></details></aside><Conteudo /></div>
      </article>
      <a className="case-page-return" href="/#casos">Voltar aos casos</a>
    </main>
    <footer><div className="container footer-inner"><span>© Ronaldo Amorim</span><a href="/">Página inicial</a></div></footer>
  </>;
}
