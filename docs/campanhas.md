# Padrão de campanhas comentário-palavra no domínio

Regra da casa (17/12/2026): toda campanha em que a pessoa comenta uma
palavra e recebe uma página guia entra no dashboard da marca, com os
comentários-palavra como número principal, mais as métricas do post.
Este documento fixa como a página nasce, onde mora e como é medida,
para cada campanha nova sair igual sem reinventar.

## Estrutura

Decisão de 19/12/2026: as páginas de campanha vivem em
`/guias/<palavra>`, para não poluir a raiz do site nem do repositório
nem confundir com pastas que o Nélio já usa. No repo, uma pasta só,
`guias/`, com uma subpasta por campanha.

- Uma rota por palavra, curta e em minúsculas:
  `palestranteneliocastro.com.br/guias/<palavra>`
  Exemplos: `/guias/widget` (no ar primeiro), `/guias/mentor` (próxima, ainda não
  migrada, hoje vive no Space mentor-claude-code).
- Um arquivo estático autocontido por campanha: `guias/<palavra>/index.html`,
  sem dependência de build, fontes embutidas, funciona em qualquer
  stack que o site use. O Muse gera a página; o Claude Code só coloca
  no repo e faz deploy.
- A página antiga no Muse pode seguir como reserva. O link que vai para
  quem comenta é sempre o do domínio, a partir da migração.

## Template da página (NEXORA)

Mesma anatomia da página WIDGET, que é a referência:

1. Chrome superior: `@neliocastro` à esquerda, tag da marca à direita.
2. Capa editorial: kicker em Inter Tight, título Anton grande com uma palavra
   destacada com a marca-texto recortada do NEXORA (no fundo escuro, texto lime sem bloco), subtítulo direto, assinatura e tempo de leitura.
3. Faixa de fatos: três pontos curtos que resumem a promessa.
4. Conteúdo principal em seções numeradas (01, 02, 03...), alternando
   fundo claro `#FBF3E8` e escuro `#0C1110`, um acento por seção.
5. Elemento copiável quando fizer sentido: prompts, comandos ou textos
   prontos com botão "Copiar" e confirmação visual. É o que faz a
   página valer o comentário.
6. Fechamento escuro: tese da marca, botões Instagram e LinkedIn lado a
   lado com ícones, bloco do podcast Resumo de IA com os botões
   "Seguir no Spotify", "Seguir no Apple Podcasts" e "Seguir no
   YouTube Podcasts" lado a lado, grandes e legíveis no celular (área de toque
   de 56px, empilhando no celular), sempre com estes links exatos:
   - Spotify: https://open.spotify.com/show/5sxLMiF1CgZj4JcHJIzVu1
     (ID de 22 caracteres, terminando em JIzVu1, conferir caractere a
     caractere a cada página nova)
   - Apple Podcasts: https://podcasts.apple.com/us/podcast/resumo-de-ia-por-nélio-castro/id6848936711
   - YouTube Podcasts: https://www.youtube.com/playlist?list=PLCTRTXWdTjjI
     (rótulo "Seguir no YouTube Podcasts"; até 2026-12-21 o botão era "Seguir no
     YouTube" e apontava para o canal @palestranteneliocastro)
7. Rodapé simples com nome e Instagram.

Regras de texto e design: tom direto do Nélio, sem travessões, sem
frase genérica de IA, sem prometer cadência de postagem. Etiquetas e botões em Inter Tight; JetBrains Mono só
em prompt ou código (D-016). Fontes embutidas em woff2 (subset latino, página
final perto de 200 KB). Mobile primeiro: quem chega vem do Instagram,
no celular.

## Analytics: Vercel Web Analytics

Escolha: **Vercel Web Analytics**, o contador oficial da própria Vercel.

Por que ele e não um contador próprio:

- Já é onde o site mora. Um clique no painel (projeto > Analytics >
  Enable) e duas linhas de script na página. Sem conta nova, sem banco
  de dados, sem função serverless para manter.
- Conta pageviews e visitantes por página, então `/guias/widget` e `/guias/mentor`
  aparecem separados, filtráveis por rota e por período.
- Sem cookie de rastreamento e sem login para o visitante. Se o script
  falhar ou estiver desativado, a página abre normalmente.
- Tem API pública de leitura (`api.vercel.com/v1/query/web-analytics`),
  então o Muse consegue ler o número nas medições sem depender de
  print de tela, se o Nélio fornecer um token de acesso da Vercel
  guardado com segurança. Sem token, a leitura é pelo painel, com ele
  logado.

Snippet padrão, já embutido em toda página de campanha, antes de
`</body>`:

```html
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
```

Cuidados:

- Ativar uma vez só no painel. Vale para todas as rotas futuras.
- Se o site ganhar o componente global de analytics do framework, tirar
  o snippet da página de campanha para não contar em dobro. Um só.
- Bloqueador de anúncios esconde parte dos acessos: número é piso, não
  teto. Comparação entre campanhas continua válida.
- Contador próprio (função + banco) só se um dia precisar de evento que
  o Vercel não dá no plano atual, como clique em cada prompt copiado.
  Hoje não precisa: o número principal da campanha é o comentário.

## Entrada no dashboard

No dia em que a campanha nasce, sem esperar pedir:

1. Seção nova no dashboard da marca (`dashboard-instagram-neliocastro`)
   com o nome da campanha e a palavra.
2. Número principal: comentários com a palavra no post.
3. Números de apoio: views e interações do post, acessos à página no
   domínio (Vercel Analytics, rota da campanha), link da página.
4. Conversão simples: acessos à página divididos pelos comentários.
   É o termômetro de quanta gente que comentou realmente abriu o guia.

## Medições pós-publicação

- Duas medições padrão: manhã do dia seguinte à publicação e manhã de
  três dias depois (no WIDGET: domingo 20/12 e terça 22/12/2026).
- Em cada medição: contar comentários-palavra, ler views/interações do
  post, ler acessos da rota no Vercel Analytics, atualizar o dashboard
  e mandar o resumo para o Nélio.
- Leitura dos acessos: painel da Vercel (Analytics, filtro pela rota)
  ou API `visits/count` com filtro `requestPath eq '/guias/<palavra>'` e
  período desde a publicação, se houver token guardado.
- Depois da segunda medição, a campanha entra no acompanhamento normal
  do dashboard, sem cron próprio.

## Próxima migração: /guias/mentor

A página MENTOR (Space mentor-claude-code, teste fechado, página pronta
para compartilhar) é a próxima da fila quando o Nélio decidir. Mesmo
processo: Muse gera `guias/mentor/index.html` neste padrão, prompt para o
Claude Code, rota `/guias/mentor`, seção no dashboard quando houver post com
a palavra. Nada migrado agora.
