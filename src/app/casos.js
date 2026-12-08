// Somente metadados públicos: este módulo também é carregado na página inicial.
export const casos = [
  {
    id: "fechamento-assincrono",
    categoria: "Backend & arquitetura",
    tipo: "Experiência profissional",
    status: "published",
    titulo: "Fechamento assíncrono de pedidos",
    tituloArtigo: "Como desenvolvi um fechamento de pedidos em segundo plano",
    subtitulo: "As decisões por trás da geração de arquivos e do controle de mensagens atrasadas.",
    resumo: "Como gerar arquivos sem fazer o usuário esperar e evitar que mensagens antigas alterem o andamento de uma nova geração.",
    tags: ["NestJS", "Mensageria", "SQL Server", "Concorrência"],
  },
  {
    id: "modelagem-regras-de-negocio",
    categoria: "Engenharia de domínio & design de software",
    tipo: "Estudo de arquitetura",
    status: "published",
    titulo: "Modelagem de regras de negócio complexas",
    tituloArtigo: "Como organizar regras de negócio que mudam com frequência",
    subtitulo: "Uma reflexão sobre o que vale a pena configurar e o que deve continuar protegido no código.",
    resumo: "Como permitir que regras mudem sem perder o controle sobre o comportamento da aplicação.",
    tags: ["DDD", "Modelagem de domínio", "Design patterns", "Testes"],
  },
];
export const casosPublicados = casos.filter((caso) => caso.status === "published");
export function buscarCasoPublicado(id) { return casosPublicados.find((caso) => caso.id === id); }
