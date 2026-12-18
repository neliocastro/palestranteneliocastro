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
| `main.js` | Formulário de contato (abre o WhatsApp com a mensagem preenchida) |
| `img/` | Fotos (WebP) e imagem de compartilhamento (`og-nelio-castro.jpg`) |
| `vercel.json` | Cabeçalhos de segurança e cache |

## Links e contatos

Para trocar, procure e substitua no `index.html` (e o WhatsApp também no `main.js`):

- Instagram: `https://www.instagram.com/neliocastro/`
- LinkedIn: `https://www.linkedin.com/in/neliocastro/`
- WhatsApp: `5571992005271`
- Email: `contato@palestranteneliocastro.com.br`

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
