# palestranteneliocastro.com.br

Site de Nélio Castro, palestrante e consultor em IA. Página única, estática
(HTML, CSS e um pouco de JavaScript), sem etapa de build.

Visual baseado no design system **NEXORA**: fundos que alternam entre creme
(`#FBF3E8`) e preto esverdeado (`#0C1110`), marca-texto lime (`#B8DD10`) atrás
das linhas de destaque, títulos em Inter Tight 800 maiúsculo, números em Anton
e etiquetas em violeta.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Todo o conteúdo do site |
| `styles.css` | Tokens do NEXORA e estilos |
| `main.js` | Formulário de contato (abre o WhatsApp), player do podcast e grade do Instagram |
| `api/podcast.js` | Função da Vercel que lê o feed RSS do Resumo de IA e devolve os episódios |
| `api/instagram.js` | Função da Vercel que busca os últimos posts do Instagram pela API oficial |
| `img/` | Fotos (WebP) e imagem de compartilhamento (`og-nelio-castro.jpg`) |
| `vercel.json` | Cabeçalhos de segurança e cache |

## Links e contatos

Para trocar, procure e substitua no `index.html` (e o WhatsApp também no `main.js`):

- Instagram: `https://www.instagram.com/neliocastro/`
- LinkedIn: `https://www.linkedin.com/in/neliocastro/`
- WhatsApp: `5571992005271`
- Email: `contato@palestranteneliocastro.com.br`

## Podcast Resumo de IA

A seção do podcast lê o feed RSS no servidor e mostra o episódio mais recente
com player e os anteriores em lista. Para trocar o feed (por exemplo, quando o
feed definitivo estiver pronto), crie na Vercel a variável de ambiente
`PODCAST_FEED_URL` com a nova URL e faça um redeploy. Sem a variável, usa o
feed atual do muse.ai. A lista é atualizada a cada 30 minutos.

## Últimos posts do Instagram

O Instagram só libera os posts pela API oficial, com um token de acesso. Sem
token, a seção mostra o convite para seguir @neliocastro (o site funciona
normalmente). Para ligar a grade com os 6 últimos posts:

1. A conta @neliocastro precisa ser profissional (Criador de conteúdo ou
   Empresa), o que se muda no próprio app do Instagram.
2. Em developers.facebook.com, crie um app do tipo Business e adicione o
   produto **Instagram** (API with Instagram Login).
3. Em **API setup with Instagram login**, adicione a conta @neliocastro e gere
   o token de acesso (long-lived).
4. Na Vercel, crie a variável de ambiente `INSTAGRAM_ACCESS_TOKEN` com esse
   token e faça um redeploy.

O token de longa duração vale 60 dias. Antes de vencer, gere um novo no mesmo
painel e atualize a variável na Vercel.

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
