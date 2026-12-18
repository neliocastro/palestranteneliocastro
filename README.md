# palestranteneliocastro.com.br

Site de Nélio Castro, palestrante e consultor em IA. Página única, estática
(HTML, CSS e um pouco de JavaScript), sem etapa de build.

Visual baseado no design system **NEXORA**: fundos que alternam entre creme
(`#FBF3E8`) e preto esverdeado (`#0C1110`), marca-texto lime (`#B8DD10`) atrás
das linhas de destaque, títulos em Inter Tight 800 maiúsculo, números em Anton
e etiquetas em violeta.

Documentação do projeto: [`CLAUDE.md`](CLAUDE.md) (índice), [`memoria.md`](memoria.md) e [`docs/`](docs/).

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Todo o conteúdo do site |
| `styles.css` | Tokens do NEXORA e estilos |
| `main.js` | Player do podcast |
| `api/podcast-feed.js` | Espelho corrigido do feed em `/podcast/feed.xml` |
| `api/podcast.js` | Função da Vercel que lê o feed RSS do Resumo de IA e devolve os episódios |
| `img/` | Fotos (WebP) e imagem de compartilhamento (`og-nelio-castro.jpg`) |
| `vercel.json` | Cabeçalhos de segurança e cache |

## Links e contatos

Para trocar, procure e substitua no `index.html`:

- Instagram: `https://www.instagram.com/neliocastro/`
- LinkedIn: `https://www.linkedin.com/in/neliocastro/`
- WhatsApp: procure por `wa.me` (só nos links do botão; o número não aparece escrito na página nem nos docs)
- Email: `contato@palestranteneliocastro.com.br`

## Podcast Resumo de IA

A seção do podcast lê o feed RSS no servidor e mostra o episódio mais recente
com player e os anteriores em lista. Para trocar o feed (por exemplo, quando o
feed definitivo estiver pronto), crie na Vercel a variável de ambiente
`PODCAST_FEED_URL` com a nova URL e faça um redeploy. Sem a variável, usa o
feed atual do muse.ai. A lista é atualizada a cada 30 minutos.

## Espelho do feed do podcast

`/podcast/feed.xml` (função `api/podcast-feed.js`, via rewrite no
`vercel.json`) busca o feed original do muse.ai a cada acesso (cache de
5 minutos), coloca autor e e-mail do dono no cabeçalho do canal, aponta o
`atom:link rel="self"` para `https://palestranteneliocastro.com.br/podcast/feed.xml`
e entrega o XML. Os episódios não são alterados. É esse endereço que vai
para o Spotify for Creators e outros diretórios.

Variáveis de ambiente na Vercel:
- `PODCAST_OWNER_EMAIL` (obrigatória): e-mail do dono do podcast.
- `PODCAST_SOURCE_FEED` (opcional): troca o feed de origem.

## Publicar na Vercel

1. Na Vercel, **Add New › Project** e importe este repositório.
2. Framework Preset: **Other**. Sem build command, output directory na raiz.
3. Em **Settings › Domains**, adicione `palestranteneliocastro.com.br` e
   `www.palestranteneliocastro.com.br`, e configure no registro.br os
   registros DNS que a Vercel mostrar.

Cada push na branch `main` publica de novo automaticamente.

## Ver localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```
