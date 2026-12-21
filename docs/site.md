# Site: seções e comportamento

Ordem das seções e tema de fundo (NEXORA, alternando): hero (escuro) › sobre (creme) › temas (escuro) ›
podcast (creme) › galeria (escuro) › redes (creme) › FAQ (creme) › contato (escuro) › rodapé (creme).

- **Cabeçalho** (fixo no topo): nome, menu e, à direita, ícones do Instagram e do LinkedIn (abrem em nova aba)
  ao lado do botão "Contratar palestra". No celular o menu some e os ícones ficam, menores (34 px até 440 px,
  32 px até 370 px); só somem abaixo de 330 px, onde não cabem.
- **Hero**: título com marca-texto, texto de apoio ("...como usar dados e IA no dia a dia e no ambiente de
  trabalho"), botões "Contratar palestra" (vai para o contato) e "Ver temas", e destaques (30+ anos, Rede Bahia
  com o cargo, ESPM).
- **Sobre**: retrato do Nélio em ilustração duotone (estilo 1 do NEXORA, creme e verde-lima sobre #0C1110),
  em `img/nelio-castro-retrato-ilustracao.webp`, 4:5, sem filtro de CSS (D-013). Texto e etiquetas com o cargo
  "Especialista em Dados & IA e Gerente de Produtos Digitais" (D-010).
- **Temas**: quatro cursos e palestras numerados 01 a 04 (D-010). O título aparece em maiúsculas por CSS.
- **Podcast**: capa, player do episódio mais recente e lista dos anteriores, vindos de `/api/podcast`.
  O botão "Assinar o feed (RSS)" aponta para `/podcast/feed.xml`.
- **Redes**: botões "Siga no Instagram" e "Siga no LinkedIn" (D-005). Repetidos no rodapé.
- **Contato**: botão "Fale comigo no WhatsApp" e linha com o e-mail (D-004).
- Responsivo: menu some abaixo de 1080 px; colunas viram uma abaixo de 900 px; botões ocupam a largura
  toda abaixo de 600 px.

## Páginas de campanha (D-012)
- **`/guias/widget`**: roteiro "widget no iOS com Claude" (6 passos, 5 prompts copiáveis, vídeo do YouTube com link
  "Abrir no YouTube", fechamento com Instagram e LinkedIn, bloco do podcast com "Seguir no Spotify", "Seguir no
  Apple Podcasts" e "Seguir no YouTube Podcasts"). Arquivo `guias/widget/index.html`, entregue pronto pelo Nélio: não redesenhar.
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
| C-06 | a origem do feed falha | `/podcast/feed.xml` responde 502 com texto simples | **sem teste** |
| C-07 | `/api/podcast` falha | a seção mostra "Novos episódios toda manhã" e o link do feed | **sem teste** |
| C-08 | alguém abre a página | o número de WhatsApp não aparece escrito, só no link do botão | **sem teste** |
