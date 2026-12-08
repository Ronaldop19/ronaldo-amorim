import { useState } from "react";
import { casosPublicados } from "./casos";

export default function CasosDeAtuacao() {
  const [pagina, setPagina] = useState(0);
  const tamanhoPagina = 3;
  const paginas = Math.ceil(casosPublicados.length / tamanhoPagina);
  const casosVisiveis = casosPublicados.slice(pagina * tamanhoPagina, (pagina + 1) * tamanhoPagina);
  return (
    <section
      className="section cases-section"
      id="casos"
      aria-labelledby="casos-titulo"
    >
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Casos de uso</p>
            <h2 id="casos-titulo">
              Engenharia na prática<span>.</span>
            </h2>
          </div>
          <p>
            Problemas reais, decisões técnicas e aprendizados ao longo da
            construção de software.
          </p>
        </div>
        <div className="cases-list">
          {casosVisiveis.map((caso) => (
            <article className="case-card" key={caso.id}>
              <p className="case-label">{caso.categoria}</p>
              <h3>
                <a
                  className="case-card-title"
                  href={`/casos/${caso.id}/`}
                >
                  {caso.titulo}
                </a>
              </h3>
              <p className="case-description">{caso.resumo}</p>
              <div className="tags">
                {caso.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="case-card-footer">
                <span>{caso.tipo}</span>
                <a href={`/casos/${caso.id}/`}>Explorar case</a>
              </div>
            </article>
          ))}
        </div>
        {paginas > 1 && <nav className="cases-pagination" aria-label="Páginas dos casos"><button type="button" disabled={pagina === 0} onClick={() => setPagina(pagina - 1)}>Anterior</button><span aria-live="polite">Página {pagina + 1} de {paginas}</span><button type="button" disabled={pagina >= paginas - 1} onClick={() => setPagina(pagina + 1)}>Próxima</button></nav>}
      </div>
    </section>
  );
}
