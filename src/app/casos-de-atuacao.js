import { casosPublicados } from "./casos";

export default function CasosDeAtuacao() {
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
          {casosPublicados.map((caso) => (
            <article className="case-card" key={caso.id}>
              <p className="case-label">{caso.categoria}</p>
              <h3>
                <a
                  className="case-card-title"
                  href={`/case-studies/${caso.id}/`}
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
                <a href={`/case-studies/${caso.id}/`}>Explorar case</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
