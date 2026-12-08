# Proposta: casos de atuação

## Objetivo

Complementar a experiência profissional com exemplos concretos de desafios, contribuições, decisões e aprendizados. O primeiro caso foi implementado com base nos materiais fornecidos pelo autor e pode ser refinado posteriormente.

## Organização recomendada

Na página principal, a seção **Engenharia na prática** apresenta cards concisos entre Experiência e Competências, com acesso pelo menu. Cada card mostra título, resumo, tecnologias, natureza e link para o artigo.

Compatibilizar a seção com o carregamento progressivo e a navegação por fragmentos já existentes; um link para Casos deve abrir as seções necessárias antes de rolar até o destino. Respeitar a preferência por movimento reduzido e a leitura em telas pequenas.

O aprofundamento fica em uma página individual para cada caso publicado, com endereço compartilhável. A navegação de retorno aponta para a seção de casos.

## Estrutura sugerida para cada caso

1. **Título e resumo:** problema e tipo de solução, sem detalhes confidenciais.
2. **Contexto e desafio:** necessidade de negócio e restrições conhecidas.
3. **Minha contribuição:** responsabilidades e ações individuais, distinguindo-as das entregas da equipe.
4. **Solução e arquitetura:** componentes, fluxo de dados e decisões técnicas relevantes; incluir diagrama simplificado quando contribuir para a explicação.
5. **Resultado e aprendizado:** resultado verificável ou entrega realizada, sem inventar métricas.
6. **Tecnologias:** ferramentas efetivamente usadas no caso.

Empresa, cliente, datas e informações técnicas são opcionais e dependem da possibilidade de divulgação. Quando necessário, anonimizar e simplificar o cenário, identificando diagramas como representações simplificadas.

## Preparação do conteúdo

O autor pode fornecer o primeiro caso livremente, incluindo contexto, desafio, sua contribuição, arquitetura, tecnologias e resultado. Identificar o que pode ser publicado e o que precisa ser omitido ou generalizado. Validar dados ausentes, divergências e formulações antes da publicação. Não usar nomes de clientes, métricas, decisões ou resultados não confirmados.

## Direção de implementação

- Os metadados públicos ficam em `src/app/casos.js`, separados do card em `src/app/casos-de-atuacao.js`. Defina `id` único, `categoria`, `tipo` e `status`; somente `published` aparece na seção. Os artigos em `src/app/conteudo-casos/` são registrados em `artigo.js` e usam a estrutura compartilhada. A rota estática principal é `/casos/[slug]/`; os endereços antigos em `/case-studies/` mantêm o conteúdo e apontam a URL canônica para a nova rota.
- Pautas não validadas ficam em [rascunhos-case-studies.md](rascunhos-case-studies.md), fora do código entregue ao navegador. Adicionar um caso ao arquivo de dados somente depois de revisar informações e permissão de divulgação.
- `status` controla o catálogo e as rotas, mas não torna secreto o conteúdo em `src/app/casos.js`: esse arquivo é importado pelo cliente. Não coloque nele rascunhos ou informações privadas. A documentação versionada também fica visível a quem tiver acesso ao repositório.
- Continuar com exportação estática, sem backend, banco de dados ou bibliotecas adicionais para o controle de expansão.
- O estudo de modelagem está publicado como conteúdo conceitual em `/casos/modelagem-regras-de-negocio/`, separado de relatos de experiência profissional. A seção principal apresenta até três cards por página quando o catálogo crescer.
- Não criar casos fictícios ou placeholders visíveis ao visitante.
- Verificar navegação por mouse e teclado, telas estreitas, links para a seção, movimento reduzido e build.
