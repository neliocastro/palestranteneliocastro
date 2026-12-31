# Site: seções e comportamento

Ordem das seções e tema de fundo (NEXORA, alternando): hero (escuro) › sobre (creme) › temas (escuro) ›
podcast (creme) › galeria (escuro) › redes (creme) › FAQ (creme) › contato (escuro) › rodapé (creme).

- **Cabeçalho** (fixo no topo): nome, menu e, à direita, ícones do Instagram e do LinkedIn (abrem em nova aba)
  ao lado do botão "Contratar palestra", que fica sem seta (pedido do Nélio em 2026-12-22). No celular o menu some e os ícones ficam, menores (34 px até 440 px,
  32 px até 370 px); só somem abaixo de 330 px, onde não cabem.
- **Títulos**: h1 e h2 da home em Anton maiúsculo (D-015); h3 e FAQ em Inter Tight 800.
  Destaque do título (D-016): no fundo claro, marca-texto lime recortada à mão, menor que o texto, com o texto em
  preto; no fundo escuro, sem bloco, só a palavra em lime (menos o título do topo, que leva a marca-texto cobrindo as letras). Etiquetas e datas em Inter Tight.
- **Hero**: título com marca-texto, texto de apoio ("...como usar dados e IA no dia a dia e no ambiente de
  trabalho"), botões "Contratar palestra" (vai para o contato) e "Ver temas", e destaques (30+ anos, Rede Bahia
  com o cargo, ESPM).
- **Sobre**: retrato do Nélio em ilustração duotone (estilo 1 do NEXORA, creme e verde-lima sobre #0C1110),
  em `img/nelio-castro-retrato-ilustracao.webp`, 4:5, sem filtro de CSS (D-013). Texto e etiquetas com o cargo
  "Especialista em Dados & IA e Gerente de Produtos Digitais" (D-010).
- **Temas**: quatro cursos e palestras numerados 01 a 04 (D-010). O título aparece em maiúsculas por CSS.
- **Podcast** (D-014): logo do podcast igual à capa do Spotify e da Apple (`img/resumo-de-ia-v7.webp`), título "Resumo de IA por Nélio Castro", texto curto,
  botões "Seguir no Spotify", "Seguir no Apple Podcasts" e "Seguir no YouTube Podcasts" (playlist do podcast; nova aba), os três
  com contorno, sem destaque, e com os logos oficiais das plataformas (Simple Icons, CC0) em monocromático
  (pedidos do Nélio em 2026-12-22), player do Spotify
  (largura fluida, 352 px de altura) e cartão com os 2 episódios mais recentes de `/podcast/feed.xml` (data, título,
  descrição de até 160 caracteres e "Ouvir episódio", que abre o áudio do episódio). O cartão nasce escondido e só
  aparece se o feed carregar. Menu "Podcast" leva a `#podcast`.
- **Rodapé**: botões do Instagram e do LinkedIn e a linha "Podcast Resumo de IA" com Spotify, Apple Podcasts e YouTube Podcasts.
- **Redes**: botões "Siga no Instagram" e "Siga no LinkedIn" (D-005). Repetidos no rodapé.
- **Contato**: botão "Fale comigo no WhatsApp" e linha com o e-mail (D-004).
- Responsivo: menu some abaixo de 1080 px; colunas viram uma abaixo de 900 px; botões ocupam a largura
  toda abaixo de 600 px.

## Páginas de campanha (D-012)
- **`/guias/widget`**: roteiro "widget no iOS com Claude" (6 passos, 5 prompts copiáveis, vídeo do YouTube com link
  "Abrir no YouTube", fechamento com Instagram e LinkedIn, bloco do podcast com "Seguir no Spotify", "Seguir no
  Apple Podcasts" e "Seguir no YouTube Podcasts"). Arquivo `guias/widget/index.html`, entregue pronto pelo Nélio: não redesenhar.
- **`/guias/grill-me`**: prompt de sabatina "Grill Me" (texto enviado pelo Nélio em 2026-12-28, palavra por palavra), botão
  "Copiar prompt" com confirmação e o mesmo fechamento da `/guias/widget`, com botões "Seguir no ...". Página montada
  pelo Claude Code a pedido dele. Arquivo `guias/grill-me/index.html`.
- Próxima palavra: criar `guias/<palavra>/index.html` no padrão de `docs/campanhas.md` e acrescentar os cenários aqui.

## Cenários (spec do comportamento)

Cada cenário cita o teste que o prova (`arquivo::teste`). **Sem teste** = só descrito.
Mudou o comportamento? Atualize o cenário e o teste no mesmo commit. Rodar: `node --test`.

| # | QUANDO | ENTÃO | Teste |
|---|---|---|---|
| C-01 | o espelho recebe um feed com ou sem autor/dono no canal | o canal sai com um único `itunes:author` e `itunes:owner` (com e-mail) | `tests/podcast-feed.test.js::C-01` |
| C-02 | o espelho corrige o feed | os `<item>` saem idênticos à origem, exceto descrições com "AI Generated" (C-11, C-12) | `tests/podcast-feed.test.js::C-02` |
| C-03 | o feed tem ou não `atom:link rel="self"` | o self aponta para palestranteneliocastro.com.br/podcast/feed.xml | `tests/podcast-feed.test.js::C-03` |
| C-04 | a tag `<rss>` não declara `xmlns:itunes` | o namespace é adicionado, sem duplicar quando já existe | `tests/podcast-feed.test.js::C-04` |
| C-05 | `PODCAST_OWNER_EMAIL` não está configurada | `itunes:owner` sai só com o nome | `tests/podcast-feed.test.js::C-05` |
| C-09 | o canal tem outro `<language>` ou nenhum | sai um único `<language>pt-BR</language>` | `tests/podcast-feed.test.js::C-09` |
| C-10 | o canal tem `itunes:category` (inclusive aninhada) | saem as antigas e ficam só Technology e Business; episódios intactos | `tests/podcast-feed.test.js::C-10` |
| C-11 | `<description>` ou `<itunes:summary>` é só "AI Generated" | vira o texto padrão do programa (texto puro ou CDATA) | `tests/podcast-feed.test.js::C-11` |
| C-12 | "AI Generated" aparece no fim de uma descrição com texto real | o marcador sai e o resto fica | `tests/podcast-feed.test.js::C-12` |
| C-13 | a descrição do programa cita "Alex e Lia" | a frase é trocada por "um resumo do que saiu de mais importante em inteligência artificial, com a curadoria de Nélio Castro" | `tests/podcast-feed.test.js::C-13` |
| C-14 | uma descrição cita "newsletter(s)" | "resumem as newsletters de IA de" e "nas newsletters de inteligência artificial" são reescritas e o termo some | `tests/podcast-feed.test.js::C-14` |
| C-15 | alguém abre `/guias/widget` | aparece a página de campanha "Você descreve. O Claude cria o widget no iOS." com botões "Copiar prompt" | `tests/widget.test.js::C-15` |
| C-16 | a página `/guias/widget` mostra o podcast e o vídeo | os links do Spotify, da Apple, do canal do YouTube e do vídeo são os oficiais e o canonical é `/guias/widget` | `tests/widget.test.js::C-16` |
| C-17 | a página `/guias/widget` carrega | o script do Web Analytics aparece uma vez, a home não tem analytics e não há número de WhatsApp | `tests/widget.test.js::C-17` |
| C-18 | o `vercel.json` muda | `cleanUrls` e o rewrite `/podcast/feed.xml` continuam lá | `tests/widget.test.js::C-18` |
| C-19 | alguém abre a página no computador ou no celular | o cabeçalho mostra os ícones do Instagram e do LinkedIn antes de "Contratar palestra", com nova aba e aria-label | `tests/home.test.js::C-19` |
| C-20 | alguém abre a seção Podcast | título, texto, logo e os botões Spotify, Apple Podcasts e YouTube Podcasts (playlist), nessa ordem, em nova aba | `tests/home.test.js::C-20` |
| C-21 | a seção carrega no celular ou no computador | o player do Spotify ocupa 100% da largura da coluna, sem rolagem horizontal | `tests/home.test.js::C-21` |
| C-22 | a página é publicada | não há episódio escrito no HTML; a lista nasce escondida e é preenchida de `/podcast/feed.xml` | `tests/home.test.js::C-22` |
| C-23 | o feed traz episódios em qualquer ordem | aparecem os 2 mais recentes, do novo para o antigo, com descrição curta e link https | `tests/home.test.js::C-23` |
| C-24 | o feed vem vazio | a lista fica vazia e escondida | `tests/home.test.js::C-24` |
| C-25 | alguém usa o menu ou o rodapé | "Podcast" leva à seção; o rodapé tem Spotify, Apple Podcasts e YouTube Podcasts | `tests/home.test.js::C-25` |
| C-26 | textos da seção e do rodapé | sem travessão | `tests/home.test.js::C-26` |
| C-27 | alguém abre `/guias/grill-me` e toca em "Copiar prompt" | o prompt completo vai para a área de transferência e o botão mostra "Copiado" | `tests/grill-me.test.js::C-27` (a cópia em si é conferida no navegador) |
| C-28 | a página `/guias/grill-me` mostra o fechamento | Instagram, LinkedIn, Spotify, Apple Podcasts e YouTube Podcasts com os links oficiais | `tests/grill-me.test.js::C-28` |
| C-29 | a página `/guias/grill-me` carrega | Web Analytics uma vez, sem travessão e sem número de WhatsApp | `tests/grill-me.test.js::C-29` |
| C-30 | um título tem destaque | no claro, bloco lime recortado atrás do texto preto; no escuro, texto lime sem bloco | `tests/home.test.js::C-30` |
| C-31 | alguém abre um guia | mesmo destaque do NEXORA da home e etiquetas em Inter Tight | `tests/home.test.js::C-31` |
| C-06 | a origem do feed falha | `/podcast/feed.xml` responde 502 com texto simples | **sem teste** |
| C-07 | `/podcast/feed.xml` falha na home | o cartão de episódios continua escondido; botões e player seguem na tela, sem erro | `tests/home.test.js::C-22` e `::C-24` (o fetch em si é conferido no navegador) |
| C-08 | alguém abre a página | o número de WhatsApp não aparece escrito, só no link do botão | **sem teste** |
