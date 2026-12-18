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
1. Vercel › Settings › Domains › Add: `palestranteneliocastro.com.br` e `www.palestranteneliocastro.com.br`
   (um redireciona para o outro).
2. No registro.br, criar os registros DNS que a Vercel mostrar (A no domínio raiz, CNAME no www).
3. Esperar a propagação e conferir HTTPS nos dois endereços.

## Rollback
Vercel › Deployments › deploy anterior de Production › Instant Rollback. Depois, reverter o commit em `main`.

## Em produção
| Data | Commit | Endereço | Observação |
|---|---|---|---|
| 2026-12-18 | `3c9d95b` | palestranteneliocastro.vercel.app | V1, ainda sem domínio próprio |
| 2026-12-18 | `552e9a9` | palestranteneliocastro.vercel.app | espelho do feed + docs; `itunes:email` conferido em produção |
