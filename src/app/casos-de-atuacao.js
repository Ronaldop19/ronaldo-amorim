import { casosPublicados } from "./casos";

export function ConteudoCaso({ caso }) {
  return (
    <div className="case-content">
      <div className="case-block"><p className="case-label">O DESAFIO</p><p>{caso.contexto}</p></div>
      <div className="case-block">
        <p className="case-label">FLUXO SIMPLIFICADO</p>
        <h4>Da solicitação ao arquivo</h4>
        <ol className="case-flow">{caso.fluxo.map(([titulo, descricao]) => <li key={titulo}><strong>{titulo}</strong><span>{descricao}</span></li>)}</ol>
        <p className="case-flow-note">Representação simplificada do fluxo de geração de arquivo.</p>
      </div>
      <div className="case-columns">
        <div className="case-block"><p className="case-label">DECISÃO EM DESTAQUE</p><h4>Proteção por geração</h4><p>{caso.decisao}</p></div>
        <div className="case-block"><p className="case-label">MINHA ATUAÇÃO</p><h4>Do serviço à interface</h4>{caso.contribuicao.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}</div>
      </div>
      <div className="case-result"><p className="case-label">ENTREGA</p><p>{caso.resultado}</p><p className="case-result-note">{caso.nota}</p></div>
    </div>
  );
}

export default function CasosDeAtuacao() {
  return (
    <section className="section cases-section" id="casos" aria-labelledby="casos-titulo">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">NA PRÁTICA</p>
            <h2 id="casos-titulo">Casos de atuação<span>.</span></h2>
          </div>
          <p>Um olhar sobre os desafios, as decisões e as soluções por trás do código.</p>
        </div>
        <div className="cases-list">
          {casosPublicados.map((caso) => (
            <details className="case" key={caso.id} id={caso.id}>
              <summary className="case-summary">
                <div className="case-summary-copy">
                  <p className="case-label">{caso.categoria} · {caso.tipo}</p>
                  <h3>{caso.titulo}</h3>
                  <p className="case-description">{caso.resumo}</p>
                  <div className="tags">{caso.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <span className="case-toggle"><span className="case-toggle-closed">Explorar caso</span><span className="case-toggle-open">Fechar caso</span><span className="case-toggle-icon" aria-hidden="true" /></span>
              </summary>
              <ConteudoCaso caso={caso} />
              <a className="case-read-more" href={`/case-studies/${caso.id}/`}>Ler página completa</a>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
