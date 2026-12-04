export const casos = [
  {
    id: "fechamento-assincrono",
    categoria: "Backend & arquitetura",
    tipo: "Experiência profissional",
    status: "published",
    titulo: "Fechamento assíncrono de pedidos",
    resumo: "Como uma plataforma corporativa passou a gerar arquivos de fechamento em segundo plano, com acompanhamento e proteção contra mensagens antigas.",
    tags: ["Next.js", "React", "NestJS", "SQL Server", "Mensageria"],
    contexto: "Uma plataforma de pedidos internos precisava gerar arquivos de fechamento sem manter a pessoa aguardando uma operação longa na tela. Era necessário acompanhar o processamento e preservar o arquivo anterior durante uma nova geração.",
    fluxo: [
      ["Interface", "Solicita e acompanha o estado"],
      ["API", "Reserva, publica e responde"],
      ["Fila", "Entrega ao menos uma vez"],
      ["Geração", "Processa no mesmo serviço"],
      ["Persistência", "Atualiza banco e arquivo"],
    ],
    decisao: "A API reserva a geração no banco e envia seu identificador na mensagem. O consumidor verifica esse identificador antes de processar e faz uma atualização condicional ao concluir ou falhar. Assim, uma mensagem antiga não altera o registro de uma geração mais recente.",
    contribuicao: [
      "No backend, implementei a reserva, a geração assíncrona de planilhas em fluxo, a atualização condicional, o reprocessamento e o download dos arquivos. O fluxo foi aperfeiçoado com a revisão da equipe.",
      "No frontend, implementei a aba de fechamento, o acompanhamento do processamento e as mensagens de espera, erro e sucesso.",
      "Também trabalhei no encaminhamento de recibos e em regras de autorização no servidor, refletidas nas ações disponíveis na interface.",
    ],
    resultado: "Geração, acompanhamento, tratamento de falhas, nova tentativa e download foram integrados e promovidos ao ambiente de homologação. Não há métrica de produção ou de redução de trabalho manual disponível.",
    nota: "O fluxo protege a conclusão de cada geração contra mensagens antigas; não representa uma garantia geral contra cobranças duplicadas.",
  },
];

export const casosPublicados = casos.filter((caso) => caso.status === "published");

export function buscarCasoPublicado(id) {
  return casosPublicados.find((caso) => caso.id === id);
}
