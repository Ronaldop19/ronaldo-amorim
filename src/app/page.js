"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import CasosDeAtuacao from "./casos-de-atuacao";

const experiencias = [
  {
    empresa: "act digital",
    cargo: "Software Engineer",
    periodo: "Fev 2026 — atual",
    contexto: "Rio de Janeiro, RJ",
    texto:
      "Atuação como engenheiro de software na act digital, desenvolvendo e evoluindo plataformas corporativas para clientes de diferentes setores.",
    clientes: [
      {
        nome: "Ambev",
        periodo: "Atuação atual",
        texto:
          "Desenvolvimento de plataformas corporativas voltadas a processos internos de negócio.",
        detalhes: [
          "Construção de interfaces com React e Next.js e de APIs REST com NestJS, TypeORM e SQL Server.",
          "Evolução de regras de negócio, integrações, processamento assíncrono e automações, incluindo rotinas de sincronização com Redis.",
          "Aplicação de testes automatizados, documentação de APIs, autenticação e controle de acesso em ambiente com Azure, Kubernetes e Datadog.",
        ],
        tags: [
          "React",
          "Next.js",
          "NestJS",
          "TypeScript",
          "SQL Server",
          "Redis",
          "Azure Cloud",
        ],
      },
      {
        nome: "B3",
        texto:
          "Manutenção e evolução de plataformas corporativas para o setor de seguros.",
        detalhes: [
          "Desenvolvimento de interfaces com AngularJS e APIs REST com Java e Spring Boot em arquitetura de microsserviços.",
          "Evolução de regras de negócio e integrações entre sistemas distribuídos, com processamento assíncrono usando Apache Kafka e Kafka Streams.",
          "Uso de testes automatizados e práticas de integração contínua, com atenção à segurança, observabilidade e resiliência.",
        ],
        tags: [
          "Java",
          "Spring Boot",
          "AngularJS",
          "Kafka",
          "Docker",
          "Kubernetes",
          "MongoDB",
          "GitHub",
        ],
      },
    ],
  },
  {
    empresa: "Nova IT",
    cargo: "Desenvolvedor Júnior / Consultor de Software",
    periodo: "Jan 2024 — fev 2026",
    contexto: "Rio de Janeiro, RJ",
    texto:
      "Consultoria técnica, integração de sistemas e automação de processos para diferentes necessidades de negócio.",
    detalhes: [
      "Levantamento de requisitos junto a clientes e avaliação de alternativas para automação e integração.",
      "Desenvolvimento de APIs e integrações com Java, Quarkus, REST, SOAP e MuleSoft, incluindo sistemas legados.",
      "Criação e evolução de automações com Python, Automation Anywhere, IBM RPA e UiPath.",
    ],
    tags: [
      "Java",
      "Quarkus",
      "Python",
      "MuleSoft",
      "Automation Anywhere",
      "UiPath",
      "IBM RPA",
    ],
  },
  {
    empresa: "Nova IT",
    cargo: "Estagiário de Desenvolvimento",
    periodo: "Mar 2023 — jan 2024",
    contexto: "Rio de Janeiro, RJ",
    texto:
      "Desenvolvimento de automações e integrações em um ambiente de microsserviços.",
    detalhes: [
      "Implementação de integrações REST e SOAP com Java e Quarkus e automações para processos corporativos.",
      "Uso de Kafka para comunicação assíncrona, com DLQ e notificações para tratamento de falhas.",
      "Aplicação do Saga Pattern e participação em projetos desktop e práticas de DevOps.",
    ],
    tags: ["Java", "Quarkus", "Kafka", "Python", "Integrações", "RPA"],
  },
];
const competencias = [
  ["Linguagens", "Java, TypeScript, JavaScript, Python e C#/.NET"],
  [
    "Backend & arquitetura",
    "Node.js, NestJS, Quarkus, Spring Boot, APIs REST e SOAP, microsserviços, Kafka e Saga Pattern",
  ],
  ["Frontend", "Angular, React, Next.js, React Query e Tailwind CSS"],
  [
    "Dados & integração",
    "SQL Server, PostgreSQL, Oracle, MongoDB, Redis, TypeORM e MuleSoft",
  ],
  [
    "Cloud & qualidade",
    "Azure, AWS, Docker, Kubernetes, Jenkins, Jest, Swagger, Datadog, Grafana e Git",
  ],
  ["Automação", "Python, Automation Anywhere, IBM RPA e UiPath"],
];
export default function Home() {
  const [visibleSections, setVisibleSections] = useState(0);
  const [pendingTarget, setPendingTarget] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 350);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  useEffect(() => {
    const sectionForHash = {
      sobre: 1,
      experiencia: 2,
      casos: 3,
      competencias: 4,
      formacao: 5,
      contato: 6,
    };
    const navigateToHash = (hash) => {
      const target = decodeURIComponent(hash.slice(1));
      const section = sectionForHash[target];
      if (!section) return false;
      setVisibleSections((current) => Math.max(current, section));
      setPendingTarget(target);
      return true;
    };
    const onClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (
        !link ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const hash = link.getAttribute("href");
      if (navigateToHash(hash)) {
        event.preventDefault();
        window.history.pushState(null, "", hash);
      }
    };
    const onHashChange = () => navigateToHash(window.location.hash);
    onHashChange();
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
    };
  }, []);

  useEffect(() => {
    if (!pendingTarget) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(pendingTarget)?.scrollIntoView();
      setPendingTarget(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [pendingTarget, visibleSections]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || visibleSections >= 6) return;
    if (!("IntersectionObserver" in window)) {
      setVisibleSections(6);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting)
          setVisibleSections((current) => Math.min(current + 1, 6));
      },
      { rootMargin: "0px 0px 120px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [visibleSections]);

  useLayoutEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const elements = document.querySelectorAll(
      '.reveal:not([data-reveal="shown"])',
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.reveal = "shown";
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    elements.forEach((element) => {
      element.dataset.reveal = "waiting";
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [visibleSections]);

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <header className="header">
        <div className="container header-inner">
          <a
            className="brand"
            href="#inicio"
            aria-label="Ronaldo Amorim, início"
          >
            ra<span>.</span>
          </a>
          <nav aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#experiencia">Experiência</a>
            <a href="#casos">Casos</a>
            <a href="#competencias">Competências</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>
      <main id="conteudo">
        <section className="hero container" id="inicio" aria-labelledby="nome">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" /> DESENVOLVEDOR DE SOFTWARE
            </p>
            <h1 id="nome">
              Ronaldo
              <br />
              <span>Amorim.</span>
            </h1>
            <p className="hero-description">
              Transformando desafios de negócio em soluções de software.
            </p>
            <p className="hero-subtitle">
              Software Engineer <span>·</span> Rio de Janeiro, Brasil
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experiencia">
                Conheça minha trajetória
              </a>
              <a className="button button-text" href="#contato">
                Vamos conversar
              </a>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait">
              <img
                src="/ronaldo-amorim.jpg"
                alt="Ronaldo Amorim no Rio de Janeiro"
                width="400"
                height="400"
                fetchPriority="high"
              />
            </div>
            <div className="portrait-caption">
              <span /> Construindo soluções com propósito
            </div>
          </div>
          <div className="scroll-note" aria-hidden="true">
            <span /> ROLE PARA EXPLORAR
          </div>
        </section>
        {visibleSections >= 1 && (
          <section
            className="section about"
            id="sobre"
            aria-labelledby="sobre-titulo"
          >
            <div className="container section-grid reveal">
              <div>
                <p className="eyebrow">UM POUCO SOBRE MIM</p>
                <h2 id="sobre-titulo">
                  Do desafio
                  <br />à solução.
                </h2>
              </div>
              <div className="about-copy">
                <p className="lead">
                  Gosto de entender o contexto antes de escrever a primeira
                  linha de código.
                </p>
                <p>
                  Sou engenheiro de software e, desde o início da minha carreira
                  em consultoria, aprendi que desenvolver software vai além de
                  implementar funcionalidades: envolve compreender problemas,
                  avaliar alternativas e tomar decisões técnicas alinhadas às
                  necessidades do negócio.
                </p>
                <p>
                  Minha experiência abrange a concepção, o desenvolvimento e a
                  evolução de plataformas corporativas, arquiteturas
                  distribuídas, integrações entre sistemas e automações de
                  processos. Atuo em diferentes etapas do ciclo de vida do
                  software, considerando desde decisões arquiteturais até
                  aspectos de segurança, observabilidade e entrega contínua.
                </p>
                <p>
                  Busco equilibrar qualidade técnica, escalabilidade e
                  simplicidade, construindo soluções confiáveis, de fácil
                  manutenção e capazes de acompanhar a evolução do negócio.
                </p>
                <div className="about-signature">
                  Ronaldo Amorim <span>Software Engineer</span>
                </div>
              </div>
            </div>
          </section>
        )}
        {visibleSections >= 2 && (
          <section
            className="section container"
            id="experiencia"
            aria-labelledby="experiencia-titulo"
          >
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">CAMINHO PROFISSIONAL</p>
                <h2 id="experiencia-titulo">
                  Experiência<span>.</span>
                </h2>
              </div>
              <p>
                Uma trajetória construída entre desenvolvimento, integração e
                automação.
              </p>
            </div>
            <div className="experience-list">
              {experiencias.map((item) => (
                <article
                  className="experience reveal"
                  key={item.empresa + item.periodo}
                >
                  <div className="experience-meta">
                    <p>{item.periodo}</p>
                    <span>{item.contexto}</span>
                  </div>
                  <div className="experience-body">
                    <p className="company">{item.empresa}</p>
                    <h3>{item.cargo}</h3>
                    <p className="experience-intro">{item.texto}</p>
                    {item.detalhes && (
                      <ul className="detail-list">
                        {item.detalhes.map((detalhe) => (
                          <li key={detalhe}>{detalhe}</li>
                        ))}
                      </ul>
                    )}
                    {item.tags && (
                      <div className="tags">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    )}
                    {item.clientes && (
                      <div className="client-list">
                        {item.clientes.map((cliente) => (
                          <section
                            className="client"
                            key={cliente.nome}
                            aria-label={`Cliente ${cliente.nome}`}
                          >
                            <div className="client-heading">
                              <div>
                                <p className="client-label">CLIENTE</p>
                                <h4>{cliente.nome}</h4>
                              </div>
                              {cliente.periodo && (
                                <span className="client-period">
                                  {cliente.periodo}
                                </span>
                              )}
                            </div>
                            <p className="client-intro">{cliente.texto}</p>
                            <ul className="detail-list">
                              {cliente.detalhes.map((detalhe) => (
                                <li key={detalhe}>{detalhe}</li>
                              ))}
                            </ul>
                            <div className="tags">
                              {cliente.tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                              ))}
                            </div>
                          </section>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
        {visibleSections >= 3 && <CasosDeAtuacao />}
        {visibleSections >= 4 && (
          <section
            className="section skills-section"
            id="competencias"
            aria-labelledby="competencias-titulo"
          >
            <div className="container">
              <div className="section-heading reveal">
                <div>
                  <p className="eyebrow">O QUE FAÇO</p>
                  <h2 id="competencias-titulo">
                    Competências<span>.</span>
                  </h2>
                </div>
                <p>
                  Ferramentas e práticas que fazem parte da minha experiência.
                </p>
              </div>
              <div className="skills-grid">
                {competencias.map(([titulo, descricao]) => (
                  <article className="skill reveal" key={titulo}>
                    <span className="skill-mark" aria-hidden="true" />
                    <h3>{titulo}</h3>
                    <p>{descricao}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
        {visibleSections >= 5 && (
          <section
            className="section container education reveal"
            id="formacao"
            aria-labelledby="formacao-titulo"
          >
            <div>
              <p className="eyebrow">APRENDIZADO CONTÍNUO</p>
              <h2 id="formacao-titulo">
                Formação<span>.</span>
              </h2>
            </div>
            <div className="education-content">
              <p className="company">Estácio</p>
              <h3>
                Curso Superior de Tecnologia em Análise de Sistemas de
                Computação
              </h3>
              <p>Fevereiro de 2021 — dezembro de 2023</p>
              <div className="courses">
                <span>CURSOS EM DESTAQUE</span>
                <p>
                  Java POO · Java Básico · Quarkus e APIs RESTful ·
                  Microsserviços com Kafka · Salesforce Certified MuleSoft
                  Developer I
                </p>
              </div>
            </div>
          </section>
        )}
        {visibleSections >= 6 && (
          <section
            className="contact"
            id="contato"
            aria-labelledby="contato-titulo"
          >
            <div className="container contact-inner reveal">
              <div>
                <p className="eyebrow">VAMOS NOS CONECTAR</p>
                <h2 id="contato-titulo">
                  Uma boa conversa
                  <br />é um ótimo começo<span>.</span>
                </h2>
                <p>
                  Para trocar ideias, falar sobre tecnologia ou novas
                  oportunidades, entre em contato.
                </p>
              </div>
              <div className="contact-links">
                <a href="mailto:ronaldop.amorim@hotmail.com">
                  ronaldop.amorim@hotmail.com
                </a>
                <div>
                  <a
                    href="https://www.linkedin.com/in/ronaldo-amorim-861655234"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/Ronaldop19"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
                <span>Rio de Janeiro, RJ · Brasil</span>
              </div>
            </div>
          </section>
        )}
        {visibleSections < 6 && (
          <div
            ref={sentinelRef}
            className="scroll-sentinel"
            aria-hidden="true"
          />
        )}
      </main>
      {showBackToTop && (
        <button
          className="back-to-top"
          type="button"
          aria-label="Voltar ao início da página"
          onClick={() => window.scrollTo({ top: 0 })}
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      )}
      {visibleSections >= 6 && (
        <footer>
          <div className="container footer-inner">
            <span>© Ronaldo Amorim</span>
            <span>Desenvolvido com cuidado e café.</span>
            <a href="#inicio">Voltar ao início ↑</a>
          </div>
        </footer>
      )}
    </>
  );
}
