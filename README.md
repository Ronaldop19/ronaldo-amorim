# Currículo e portfólio

Projeto inicial em Next.js com exportação estática. Objetivos e orientações de desenvolvimento estão em [docs/README.md](docs/README.md).

## Executar localmente

Com Node.js instalado, execute:

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`. No PowerShell, caso a execução de `npm.ps1` esteja bloqueada, use `npm.cmd` no lugar de `npm`.

### Testar no celular localmente

Conecte o celular ao Wi-Fi da mesma rede do computador (o computador pode estar conectado por cabo). Em um terminal, execute `ipconfig` e procure o **Endereço IPv4** do adaptador conectado (Ethernet ou Wi-Fi). Copie `.env.example` para `.env` e informe esse endereço, sem protocolo nem porta:

```env
DEV_ORIGIN=192.168.1.10
```

O `.env` é local e ignorado pelo Git. O `.env.example` documenta as variáveis e pode ser versionado. A variável é opcional quando você usa apenas `localhost`.

No computador, inicie o servidor para aceitar conexões da rede local:

```powershell
npm.cmd run dev -- --hostname 0.0.0.0
```

No navegador do celular, acesse `http://IP-DO-COMPUTADOR:3000`, substituindo pelo endereço configurado (por exemplo, `http://192.168.1.10:3000`). Mantenha o terminal do servidor aberto; as alterações locais são atualizadas durante o desenvolvimento. Para encerrar, pressione `Ctrl+C` no terminal do servidor.

Se a página não abrir, confirme se os dispositivos estão na mesma rede, se o endereço IPv4 está correto e se a rede permite comunicação entre dispositivos. O firewall do Windows também pode exigir permissão para o Node.js em redes privadas.

Se o IPv4 do computador mudar, atualize `DEV_ORIGIN` no `.env` e reinicie o servidor para que o Next.js permita o carregamento dos arquivos de desenvolvimento pelo novo endereço.

Para gerar os arquivos estáticos em `out/`, execute `npm run build`. A pasta `node_modules/` é gerada pela instalação e não deve ser versionada.

O gerador oficial `create-next-app` também pode criar automaticamente um projeto Next.js, incluindo `src/` quando essa opção é escolhida. A pasta `docs/` é uma convenção adicional e pode ser criada conforme a necessidade do projeto.
