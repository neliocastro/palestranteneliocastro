# Pendências e próximos passos

> Estado volátil: o que falta fazer e o que acompanhar. Muda a cada sessão; decisões ficam no `memoria.md`.
> Ao resolver um item, apague-o daqui e registre o resultado onde ele pertence
> (decisão → `memoria.md`; procedimento → `operacao.md`). Revisado em 2026-12-21 (última mudança: botão "Seguir no YouTube Podcasts" em /guias/widget).

## Pendências
- **Aviso de certificado no domínio** (Nélio): em 2026-12-21 o Kaspersky do computador dele mostrou "certificado
  não confiável" em palestranteneliocastro.com.br (o endereço vercel.app abriu normal). Conferir no celular, fora
  da rede do Kaspersky, e em Vercel › Settings › Domains se o certificado está válido.
- **Retrato ilustrado no Sobre** (Nélio): conferir o preview da branch `claude/project-thread-rx5byn` e aprovar o
  merge; depois registrar o commit em produção em `docs/operacao.md`.
- **Campanha WIDGET** (Nélio): `/guias/widget` no ar desde 2026-12-19 (Web Analytics ativo). Passar a mandar
  o link novo a quem comentar WIDGET e testar no celular o "Copiar prompt". Medições em 20/12 e 22/12.
  Próxima página da fila: `/guias/mentor`, quando o Nélio decidir.
- **Spotify for Creators** (Nélio): cadastrar `https://palestranteneliocastro.com.br/podcast/feed.xml` (nunca a
  URL de origem do muse.ai, P-01) e acompanhar a aprovação. Ele ajusta o podcast depois; não mexer no espelho
  do feed sem pedido dele.
- **Descrição do episódio de 17/12** (Nélio decide): ainda cita "Lia e Alex"; só a frase do programa foi trocada
  (D-007). Perguntar se troca também.
- **Apple Podcasts** (Nélio): o espelho já traz pt-BR e as categorias que a Apple exige; falta ele cadastrar o feed.
- **Feed definitivo do podcast** (Nélio): o atual é o do muse.ai. Quando houver outro, trocar `PODCAST_FEED_URL`
  e `PODCAST_SOURCE_FEED` na Vercel e fazer redeploy.
- **Caixa contato@palestranteneliocastro.com.br** (Nélio): não confirmado se existe. Confirmar ou trocar o
  e-mail exibido no site.
- **Depoimentos e logos de clientes** (Nélio): aguardando material real (D-008).
- **Artigos / blog** (Nélio decide): definir uma forma prática de publicar; a seção foi removida (D-008, R-002).
- **Consultoria**: saiu da lista de temas (D-010), mas o FAQ ainda cita consultoria. Perguntar ao Nélio se
  mantém a pergunta do FAQ e o e-mail de contato como estão.
- **Testes que faltam**: cenários C-06, C-07 e C-08 de `docs/site.md` estão sem teste automatizado.
- **Sugestão (não pedida)**: enviar o `sitemap.xml` ao Google Search Console e conferir a prévia de
  compartilhamento (WhatsApp, LinkedIn). Só com o OK do Nélio.

## Próximos passos
1. Nélio cadastra o feed no Spotify e acompanha a aprovação.
2. Resolver as pendências acima conforme o Nélio mandar material ou decisão.
