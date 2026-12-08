// Somente metadados públicos: este módulo também é carregado na página inicial.
export const casos = [
  {
    id: "fechamento-assincrono",
    categoria: "Backend & arquitetura",
    tipo: "Experiência profissional",
    status: "published",
    titulo: "Fechamento assíncrono de pedidos",
    tituloArtigo: "Projetando um fluxo assíncrono resiliente para o fechamento de pedidos",
    subtitulo: "Decisões arquiteturais, concorrência e consistência de dados em uma plataforma corporativa.",
    resumo: "Como estruturar a geração de arquivos de fechamento em segundo plano, preservando o último arquivo disponível e protegendo o estado da operação contra mensagens de gerações anteriores.",
    tags: ["NestJS", "Mensageria", "SQL Server", "Concorrência"],
  },
  {
    id: "modelagem-regras-de-negocio",
    categoria: "Engenharia de domínio & design de software",
    tipo: "Estudo de arquitetura",
    status: "published",
    titulo: "Modelagem de regras de negócio complexas",
    tituloArtigo: "Modelando regras de negócio complexas sem transformar o código em um labirinto",
    subtitulo: "Flexibilidade, consistência e evolução de regras em plataformas corporativas: quando parametrizar, quando abstrair e quando manter a solução simples.",
    resumo: "Como estruturar regras configuráveis em plataformas corporativas, preservando a consistência do domínio e evitando abstrações que dificultam a evolução do sistema.",
    tags: ["DDD", "Modelagem de domínio", "Design patterns", "Testes"],
  },
];
export const casosPublicados = casos.filter((caso) => caso.status === "published");
export function buscarCasoPublicado(id) { return casosPublicados.find((caso) => caso.id === id); }
