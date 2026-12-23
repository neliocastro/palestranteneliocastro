# D-014 — Seção Podcast com Spotify embutido e episódios do espelho do feed

> Status: aprovada em 2026-12-19 | substitui: D-006 | substituída por: —

## Contexto
O podcast "Resumo de IA por Nélio Castro" foi publicado no Spotify e no Apple Podcasts. O Nélio pediu uma seção
com os botões de seguir, o player do Spotify e os episódios mais recentes lidos de `/podcast/feed.xml`, sem
episódio escrito no código e sem erro na tela se o feed falhar.

## Alternativas
| Opção | Prós | Contras |
|---|---|---|
| A (escolhida) Navegador lê `/podcast/feed.xml` (mesma origem) | lê exatamente o feed pedido, com as descrições já limpas; preview lê o próprio espelho; uma função a menos | parse no navegador; sem cache próprio além dos 5 min do espelho |
| B Manter `/api/podcast` lendo o espelho pela URL pública | JSON pronto, cache de 30 min | função chamando o próprio domínio; preview leria produção; `PODCAST_FEED_URL` podia apontar para a origem sem limpeza |

## Decisão
`main.js` busca `/podcast/feed.xml`, ordena por `pubDate` (a origem vem em ordem crescente), mostra os 2 episódios mais recentes (o pedido inicial era 5; o Nélio reduziu para 2 em 2026-12-19)
com data, título, descrição curta e link para ouvir (link do episódio ou, sem ele, o áudio). O cartão nasce com
`hidden` e só aparece com episódios. A logo é a capa das plataformas, em `img/resumo-de-ia-v7.webp` (arquivo novo por causa do cache de `/img`; a capa antiga saiu). `api/podcast.js` foi removido. Rollback: reverter o commit.

## Consequências
- A variável `PODCAST_FEED_URL` deixou de ser usada.
- 2026-12-21: o podcast entrou no YouTube Podcasts e o botão da home e do rodapé virou "Seguir no YouTube
  Podcasts", com a playlist, como em `/guias/widget`.

## Referências
`index.html` (seção `#podcast` e rodapé), `main.js`, `styles.css`, `tests/home.test.js` (C-20 a C-26), D-007, D-012.
