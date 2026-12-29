# Arquitetura

## Stack
- Página única estática: `index.html`, `styles.css`, `main.js`, imagens em `img/` (WebP; `og-nelio-castro.jpg`
  para compartilhamento). Sem build e sem dependências npm.
- Páginas de campanha (D-012): uma pasta por palavra com um `index.html` autocontido (fontes e estilos
  embutidos). Ficam em `guias/`: hoje `guias/widget/index.html` → `/guias/widget` e `guias/grill-me/index.html` → `/guias/grill-me`. Cada uma carrega `/_vercel/insights/script.js`.
- Fontes: Google Fonts (Anton, Inter Tight e JetBrains Mono nas datas do podcast e no rodapé), carregadas no `<head>`.
- `main.js`: lista dos 2 episódios mais recentes, lida no navegador de `/podcast/feed.xml` (D-014).
- Funções serverless da Vercel (Node, CommonJS, `fetch` nativo) em `api/`.
- `vercel.json`: cabeçalhos de segurança, cache longo em `/img/*` e rewrite `/podcast/feed.xml` → `/api/podcast-feed`.
- `.vercelignore`: não publica `tests/`, `docs/` nem os `.md`.

## Funções
| Rota | Arquivo | O que faz | Cache |
|---|---|---|---|
| `/podcast/feed.xml` | `api/podcast-feed.js` | espelho do feed com autor, dono, idioma pt-BR e categorias injetados (D-007) | 5 min |

## Variáveis de ambiente (Vercel › Settings › Environment Variables)
| Nome | Obrigatória | Uso |
|---|---|---|
| `PODCAST_OWNER_EMAIL` | sim | e-mail do dono no `itunes:owner` do espelho |
| `PODCAST_SOURCE_FEED` | não | feed de origem do espelho; padrão: muse.ai |

## Serviços externos
- **muse.ai**: hospeda o podcast e o feed de origem
  (`https://muse.ai/podcasts/feed/1479207105279081/8e5b3f41-c4fb-4b20-9dc0-94bd25d9f7f1`).
- **WhatsApp** (`wa.me`): botão de contato com mensagem pronta. O número fica só no link.
- **Instagram** e **LinkedIn**: só links de saída.
- **GitHub**: `neliocastro/palestranteneliocastro`, conectado à Vercel.
- **Registro.br**: registro do domínio e DNS (modo avançado). Registros no `docs/operacao.md`.
- **YouTube** (`youtube-nocookie.com`): vídeo embutido em `/guias/widget`, com link de reserva. Em `/guias/widget`, o botão "Seguir no YouTube Podcasts" aponta para a playlist do podcast (https://www.youtube.com/playlist?list=PLCTRTXWdTjjI); a home e o rodapé usam o mesmo rótulo e a mesma playlist (D-014, 2026-12-21).
- **Spotify** e **Apple Podcasts**: botões "Seguir" do podcast na home e em `/guias/widget`. Na home há também o
  player embutido do Spotify (`open.spotify.com/embed/show/5sxLMiF1CgZj4JcHJIzVu1`).
- **Simple Icons** (CC0, simpleicons.org): logos de Spotify, Apple Podcasts e YouTube copiados como SVG embutido nos
  botões do podcast da home. Sem dependência npm.
- **Vercel Web Analytics**: contagem de acessos das páginas de campanha (filtro `requestPath eq '/guias/<palavra>'`). Precisa estar ativado no painel
  (projeto › Analytics › Enable); sem isso a página abre, só não conta.
- **Vercel**: hospedagem e certificado HTTPS automático do domínio.
