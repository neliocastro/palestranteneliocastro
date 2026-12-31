# Operação

## Deploy
- Automático na Vercel a cada push: branch qualquer = preview; `main` = produção.
- Projeto: `palestranteneliocastro` no time "Nélio Castro's projects" (Hobby).
- Antes do merge em `main`: `node --test`, conferir o preview no computador e no celular, conferir
  `/podcast/feed.xml` no preview.

## Variáveis de ambiente
1. Vercel › projeto › Settings › Environment Variables › Add.
2. Marcar Production e Preview. Variável marcada como Sensitive pode ficar só em Production: aí o preview
   não a enxerga e o teste dela só é possível em produção.
3. **Redeploy** (Deployments › ⋯ › Redeploy): a variável só vale em deploy novo.

## Domínio
Configurado na Vercel em 2026-12-18: `palestranteneliocastro.com.br` (Production, principal) e
`www.palestranteneliocastro.com.br` (redirect 308 para o principal). O domínio usa os servidores DNS do
Registro.br; os registros ficam em registro.br › domínio › Configurar endereçamento › Modo avançado.

| Tipo | Nome | Valor |
|---|---|---|
| A | (vazio / @) | `216.198.79.1` |
| CNAME | www | `6df184bd61559a64.vercel-dns-017.com.` |

Registros criados no registro.br em 2026-12-18 (a zona ficou cerca de 30 min "em transição" depois de ativar o
modo avançado, e a Vercel validou em torno de 1h50 depois de salvar). Depois de salvar, conferir em Vercel › Settings › Domains (os dois ficam "Valid Configuration") e HTTPS nos
dois endereços. Se a Vercel mostrar outros valores no futuro, valem os da Vercel.

## Rollback
Vercel › Deployments › deploy anterior de Production › Instant Rollback. Depois, reverter o commit em `main`.

## Em produção
| Data | Commit | Endereço | Observação |
|---|---|---|---|
| 2026-12-18 | `3c9d95b` | palestranteneliocastro.vercel.app | V1, ainda sem domínio próprio |
| 2026-12-18 | `552e9a9` | palestranteneliocastro.vercel.app | espelho do feed + docs; `itunes:email` conferido em produção |
| 2026-12-18 | `b1a2c97` (depois `2d01144`, só docs) | palestranteneliocastro.com.br | domínio próprio no ar: apex e www válidos na Vercel, www redireciona para o apex, HTTPS ok, feed 200 com 6 episódios, 1 author, 1 owner e e-mail |
| 2026-12-19 | `f572454` | palestranteneliocastro.com.br | página de campanha `/guias/widget` (PR 1): título, 5 botões de copiar, vídeo e link "Abrir no YouTube", botões Spotify, Apple e YouTube com os links exatos, script do Web Analytics respondendo 200; `/widget` dá 404; feed 200 com 7 episódios e `itunes:owner`; home igual |
| 2026-12-19 | `f49783c` | palestranteneliocastro.com.br | ícones de Instagram e LinkedIn no cabeçalho também no celular (PR 3): CSS novo servido, 2 ícones com nova aba e `noopener`; feed 200 com 7 episódios, pt-BR, 1 owner e e-mail |
| 2026-12-19 | `baef980` | palestranteneliocastro.com.br | retrato ilustrado na seção Sobre (PR 5, D-013): `/img/nelio-castro-retrato-ilustracao.webp` 819x1024 servida, sem filtro no CSS; feed 200 com 7 episódios, pt-BR e `itunes:owner`; home igual |
| 2026-12-21 | `83b7d95` | palestranteneliocastro.vercel.app | `/guias/widget` com "Seguir no YouTube Podcasts" → playlist PLCTRTXWdTjjI (abre, 8 vídeos); Spotify e Apple iguais; feed 200 com 8 episódios e `itunes:owner`. No domínio .com.br o Kaspersky do computador do Nélio bloqueou com aviso de certificado não confiável: não conferido por ele |
| 2026-12-23 | `2adf8af` | palestranteneliocastro.com.br | seção Podcast nova (PR 7, D-014): botões Spotify, Apple Podcasts e YouTube Podcasts com os links certos, player do Spotify, 2 episódios lidos do feed (22/12 e 21/12), capa v7, rodapé com os três links, cabeçalho sem seta, sem rolagem lateral; feed e `/guias/widget` 200 |
| 2026-12-28 | `8faade8` | palestranteneliocastro.com.br | página `/guias/grill-me` (PR 11): conferidos no domínio o título e o texto do prompt; deploy da Vercel com sucesso |
| 2026-12-30 | `3dfa173` | palestranteneliocastro.com.br | títulos da home em Anton (PR 13, D-015); conferido o topo da home no domínio pelo Chrome |
| 2026-12-31 | `9028c6c` | palestranteneliocastro.com.br | home e guias no NEXORA atual (PR 15, D-016); deploy da Vercel concluído; falta conferir no navegador |
| 2026-12-31 | `af88c21` | palestranteneliocastro.com.br | marca-texto no título do topo da home e em "Grill Me" (PR 17); deploy da Vercel concluído; falta conferir no navegador |
