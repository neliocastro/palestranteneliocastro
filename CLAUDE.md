# CLAUDE.md — palestranteneliocastro.com.br

Site pessoal de Nélio Castro, palestrante e consultor em IA: página única estática (HTML, CSS, JS, sem build)
com uma função serverless (o espelho do feed) e páginas de campanha em pastas próprias em `guias/` (ex. `/guias/widget`, D-012), publicada na Vercel a partir do GitHub. Dono: Nélio. Fuso: America/Bahia (UTC-3).
Responda em português do Brasil.

> ⚠️ Site público com o nome, a imagem e os contatos do Nélio. Tudo que vai para `main` entra em produção
> na hora. Dados pessoais (e-mail, número de WhatsApp) não ficam escritos na página nem no repositório.

## Memória e documentos
@memoria.md

| Documento | Quando ler |
|---|---|
| `memoria.md` | sempre (carregado acima): decisões D-/R- (o porquê) e lições P- |
| `docs/pendencias.md` | início de toda sessão: o que falta e o que acompanhar |
| `docs/decisoes/` | ADR de decisão nova com trade-off (`TEMPLATE.md`) |
| `docs/arquitetura.md` | arquivos, funções, variáveis de ambiente, serviços externos e limites |
| `docs/site.md` | o que cada seção faz e os cenários QUANDO/ENTÃO com o teste de cada um |
| `docs/campanhas.md` | padrão das páginas de campanha comentário-palavra (`/guias/<palavra>`) |
| `docs/operacao.md` | runbooks: deploy, variáveis, domínio, rollback; o que está em produção |
| `.agent-work/<tarefa>.md` | journal local de tarefa em andamento; ler ao retomar |

**Autoridade:** valores = código (`index.html`, `styles.css`, `api/*.js`, `vercel.json`). Porquês = `memoria.md`.
Os docs descrevem. Se código, memória e docs divergirem, **pare e avise**: não escolha um lado sozinho.

## Regras de trabalho
1. Se um pedido contradisser uma decisão registrada, pare e avise antes de alterar, dizendo qual decisão.
2. Visual segue o design system NEXORA (tokens no topo de `styles.css`). Sem travessão no texto do site.
3. Não adicione etapa de build, framework ou dependência npm sem autorização (D-001).
4. Decisão não se apaga: marque como substituída e mova para `docs/memoria-arquivo.md`.
5. Não invente fatos (depoimentos, clientes, números): conteúdo de exemplo não vai para produção (D-008).
6. Decisão aprovada: atualize o `memoria.md` e o doc afetado no mesmo commit.
7. Toda mudança no site ou no feed atualiza no mesmo commit os docs afetados (`CLAUDE.md`, `memoria.md`,
   `docs/`) e o `docs/pendencias.md`. Pedido do Nélio em 2026-12-18.

## Fluxo de trabalho
1. Ler `docs/pendencias.md` e, se houver, o journal em `.agent-work/`.
2. Plano resumido → aprovação → implementação.
3. Rodar `node --test` e conferir o site no computador e no celular (390 px). Mostrar o diff.
4. Commit só dos arquivos listados, em português. Mudança de risco: branch → preview da Vercel → merge em `main`.
5. Deploy: automático na Vercel a cada push (branch = preview, `main` = produção). Conferir a URL e registrar
   em `docs/operacao.md` o commit em produção.
6. Fim da sessão: atualizar `docs/pendencias.md`.

## Emergência: tirar o site do ar ou voltar atrás
- Voltar para a versão anterior: Vercel › Deployments › deploy anterior de Production › **Instant Rollback**.
- Tirar do ar: Vercel › Settings › Domains › remover o domínio (o endereço vercel.app continua ativo).

## Regras de engenharia
- Antes de commitar: `node --test` (testes em `tests/`) e `node --check` nos `.js` alterados.
- Funções em `api/` não quebram a página: se a origem falhar, a seção mostra o texto padrão.
- `tests/`, `docs/` e os `.md` não são publicados (`.vercelignore`).

## Proibido sem aprovação explícita
- Escrever e-mail pessoal, número de WhatsApp ou token em arquivo versionado, log ou print.
- Mexer em DNS do domínio, remover domínio, apagar projeto ou deploy na Vercel.

## Pegadinhas do ambiente
- Variável de ambiente nova na Vercel só vale no próximo deploy: faça redeploy depois de criar.
- A Vercel pede passkey em ações sensíveis: só o Nélio confirma.
- A rede do agente na nuvem não alcança muse.ai, vercel.app, o domínio do site nem DNS público: teste feed,
  preview e domínio pelo navegador do Nélio.
- DNS no registro.br: depois de ativar o modo avançado, a zona fica ~30 min "em transição"; a propagação levou
  ~1h50 (P-03). Só mexa em DNS com aprovação explícita.
- Cache: `/podcast/feed.xml` fica 5 min em cache na borda; a lista de episódios da home lê esse endereço.
