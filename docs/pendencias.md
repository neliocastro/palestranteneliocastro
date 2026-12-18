# Pendências e próximos passos

> Estado volátil: o que falta fazer e o que acompanhar. Muda a cada sessão; decisões ficam no `memoria.md`.
> Ao resolver um item, apague-o daqui e registre o resultado onde ele pertence
> (decisão → `memoria.md`; procedimento → `operacao.md`). Revisado em 2026-12-18.

## Pendências
- **Domínio palestranteneliocastro.com.br**: ainda não ligado ao projeto na Vercel. Falta: adicionar em
  Settings › Domains e criar os registros DNS no registro.br (Nélio confirma no registro.br).
- **E-mail no espelho do feed**: `PODCAST_OWNER_EMAIL` criada na Vercel em 2026-12-18. Falta: conferir
  `itunes:email` no feed depois do redeploy.
- **Spotify for Creators**: submeter `https://palestranteneliocastro.com.br/podcast/feed.xml` depois do domínio
  no ar (Nélio faz).
- **Feed definitivo do podcast**: o atual é o do muse.ai. Quando houver outro, trocar `PODCAST_FEED_URL` e
  `PODCAST_SOURCE_FEED` na Vercel e fazer redeploy.
- **Caixa contato@palestranteneliocastro.com.br**: não confirmado se existe. Falta: Nélio confirmar ou trocar.
- **Depoimentos e logos de clientes**: aguardando material real do Nélio (D-008).

## Próximos passos
1. Domínio no ar e espelho do feed conferido em produção.
2. Submeter o feed ao Spotify e acompanhar a aprovação.
3. Decidir como publicar artigos (volta da seção de blog).
