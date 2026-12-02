# Currículo e portfólio

Projeto inicial em Next.js com exportação estática. Objetivos e orientações de desenvolvimento estão em [docs/README.md](docs/README.md).

## Executar localmente

Com Node.js instalado, execute:

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`. No PowerShell, caso a execução de `npm.ps1` esteja bloqueada, use `npm.cmd` no lugar de `npm`.

Para gerar os arquivos estáticos em `out/`, execute `npm run build`. A pasta `node_modules/` é gerada pela instalação e não deve ser versionada.

O gerador oficial `create-next-app` também pode criar automaticamente um projeto Next.js, incluindo `src/` quando essa opção é escolhida. A pasta `docs/` é uma convenção adicional e pode ser criada conforme a necessidade do projeto.
