# Proposta: casos de atuação

## Objetivo

Complementar a experiência profissional com exemplos concretos de desafios, contribuições, decisões e aprendizados. A proposta aguarda o primeiro caso do autor; não pressupõe conteúdo, resultados ou autorização para divulgar detalhes de clientes.

## Organização recomendada

Adicionar à página principal uma seção **Casos de atuação**, entre Experiência e Competências, e um acesso no menu. Cada caso começa fechado e apresenta um título claro, uma descrição curta e tecnologias relevantes. Um controle expande os detalhes na própria página. Usar `details` e `summary` nativos, com indicação visual do estado, operação por teclado e conteúdo acessível sem depender da animação.

Permitir que cada caso seja aberto e fechado independentemente. Abrir e fechar não deve causar saltos inesperados nem impedir a leitura em telas pequenas. Respeitar a preferência por movimento reduzido. Compatibilizar a seção com o carregamento progressivo e a navegação por fragmentos já existentes; um link para Casos deve abrir as seções necessárias antes de rolar até o destino.

Manter inicialmente o site em uma página. Caso os textos e diagramas cresçam a ponto de prejudicar a leitura, considerar páginas individuais com links diretos, mantendo resumos na página principal. Essa decisão pode ser revista após conhecer o primeiro caso.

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

- Guardar os dados dos casos em arquivo local dedicado, separado dos componentes visuais e fácil de atualizar.
- Continuar com exportação estática, sem backend, banco de dados ou bibliotecas adicionais para o controle de expansão.
- Manter os detalhes fechados inicialmente e sem criar casos fictícios ou placeholders visíveis ao visitante.
- Verificar navegação por mouse e teclado, telas estreitas, links para a seção, movimento reduzido e build.
