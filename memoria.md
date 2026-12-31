# Memória do projeto — palestranteneliocastro.com.br

Histórico vivo de decisões e aprendizados. Só o que ajuda a continuidade: sem conversas e sem estado volátil
(pendências ficam em `docs/pendencias.md`; o que está em produção, em `docs/operacao.md`).

**Convenções**
- IDs fixos: `D-` decisão aprovada, `R-` rejeitada, `P-` problema/lição. Nunca reutilize um ID.
- Decisão não se apaga: quando mudar, marque `SUBSTITUÍDA por D-0xx` e mova para `docs/memoria-arquivo.md`.
- Decisão nova com trade-off real ganha `docs/decisoes/D-0xx-titulo.md`; aqui fica o resumo com o link.
- Limite: ~250 linhas. Datas em AAAA-MM-DD.

---

## Decisões aprovadas

### Escopo e arquitetura
- **D-001 (2026-12-18)** Site estático de página única, sem build, com funções serverless só onde precisa de
  servidor. Motivo: simples de manter e de publicar na Vercel a partir do GitHub.
- **D-002 (2026-12-18)** Visual pelo design system NEXORA (creme e preto esverdeado alternando por seção,
  marca-texto lime, Anton nos títulos e números (D-015 trocou a Inter Tight 800 dos títulos grandes), violeta nas etiquetas). O wireframe
  "Site palestrante Nélio Castro" definiu o conteúdo; o NEXORA, o visual.
- **D-003 (2026-12-18)** Hospedagem na Vercel (plano Hobby), deploy automático: `main` = produção,
  outras branches = preview. Domínio: palestranteneliocastro.com.br.

### Conteúdo e contato
- **D-004 (2026-12-18)** Contato só por botão "Fale comigo no WhatsApp" com mensagem pronta, mais o e-mail
  de contato em linha pequena. Sem formulário e sem o número escrito na página.
- **D-005 (2026-12-18)** Redes: só botões "Siga no Instagram" (lime) e "Siga no LinkedIn" (preto) sobre fundo
  creme, sem setas, numa faixa antes do FAQ e no rodapé. Instagram @neliocastro; LinkedIn /in/neliocastro. No cabeçalho
  ficam também dois ícones (Instagram e LinkedIn) ao lado de "Contratar palestra", visíveis no celular (pedido
  do Nélio em 2026-12-19).
- **D-014 (2026-12-19)** Seção Podcast da home (substitui D-006): título "Resumo de IA por Nélio Castro", logo
  igual à capa do Spotify e da Apple (`img/resumo-de-ia-v7.webp`, sem redesenho; escolha do Nélio em 2026-12-20, no lugar da capa antiga), botões "Seguir no Spotify", "Seguir no Apple
  Podcasts" e "Seguir no YouTube Podcasts" (playlist do podcast https://www.youtube.com/playlist?list=PLCTRTXWdTjjI; até 2026-12-21 era "Seguir no YouTube" com o canal, trocado por escolha do Nélio quando o podcast entrou no YouTube),
  player do Spotify embutido e os 2 episódios mais recentes lidos (eram 5; o Nélio pediu 2 no mesmo dia) no navegador de `/podcast/feed.xml`
  (mesma origem, já com as descrições limpas do D-007), ordenados por data. Feed fora do ar: a lista some e
  ficam botões e player. Os mesmos três links no rodapé. `/api/podcast` e `PODCAST_FEED_URL` saíram. Detalhes em
  `docs/decisoes/D-014-secao-podcast.md`. Pedido do Nélio em 2026-12-19.
- **D-007 (2026-12-18)** Espelho do feed em `/podcast/feed.xml` (`api/podcast-feed.js`): busca a origem a cada
  acesso, injeta `itunes:author` e `itunes:owner` no canal, aponta o `atom:link self` para a URL pública e
  só altera as descrições (ver abaixo). Também força `<language>pt-BR</language>` e as categorias Technology e Business (exigência da Apple, pedido do Nélio em 2026-12-18). Descrições com o marcador "AI Generated" são limpas: só o marcador vira o texto padrão do programa; no fim de texto real, é removido; a frase "Alex e Lia" da descrição do programa é trocada e o termo "newsletter" sai das descrições (2026-12-18). Os demais textos dos episódios não mudam. E-mail do dono vem da variável `PODCAST_OWNER_EMAIL`, fora do repositório.
- **D-010 (2026-12-18)** Textos aprovados pelo Nélio. Cargo: "Especialista em Dados & IA e Gerente de Produtos
  Digitais" (na Rede Bahia). Quatro temas, nesta ordem: IA na Prática para Gestores (ESPM), Assistentes
  Virtuais na Prática, Gestão de Redes Sociais com IA, O Presente & Futuro da IA (nesta ordem das palavras;
  ele confirmou). Os temas antigos "IA para Iniciantes" e "Consultoria em IA & Transformação Digital" saíram da
  lista. O texto exato fica em `index.html`.
- **D-008 (2026-12-18)** Depoimentos e logos de empresas do wireframe ficam fora até existirem reais. Seção de
  blog removida até haver forma prática de publicar artigos.

- **D-012 (2026-12-19)** Páginas de campanha comentário-palavra do Instagram (WIDGET, MENTOR e as próximas)
  ficam no domínio, dentro de `guias/`, uma subpasta por palavra (`guias/widget/index.html` responde em
  `/guias/widget` pelo `cleanUrls`), para não poluir a raiz. Padrão completo em `docs/campanhas.md`. Cada
  página é um HTML autocontido que o Nélio entrega pronto: não redesenhar nem mudar o conteúdo. A contagem de
  acessos é o script do Vercel Web Analytics dentro da própria página; a home não carrega analytics, para não
  contar em dobro. Pedido do Nélio em 2026-12-19 (a primeira versão em `/widget` nunca foi a produção).
  `/guias/grill-me` (2026-12-28) foi montada pelo Claude Code, a pedido dele, sobre o padrão da `/guias/widget`, com
  o texto do prompt enviado por ele.

- **D-013 (2026-12-19)** A foto da seção Sobre é o retrato do Nélio em ilustração duotone, feito por ele no
  muse.ai no estilo 1 do NEXORA (creme e verde-lima sobre #0C1110), recortado em 4:5. A imagem fica sem o filtro
  preto e branco do CSS. Troca de imagem sempre com nome de arquivo novo, porque `/img/*` tem cache longo.
  Escolha do Nélio em 2026-12-19, entre a ilustração dele e versões geradas por filtro.

### Domínio
- **D-011 (2026-12-18)** Domínio palestranteneliocastro.com.br: o endereço sem www é o principal; o www
  redireciona (308) para ele. DNS fica nos servidores do Registro.br, em modo avançado, com A `@` → 216.198.79.1
  e CNAME `www` → valor que a Vercel mostra em Settings › Domains (ver `docs/operacao.md`). No ar desde
  2026-12-18.

### Processo e documentação
- **D-009 (2026-12-18)** Estrutura de documentação pelo Framework de Contexto: `CLAUDE.md` (índice) +
  `memoria.md` + `docs/pendencias.md` + `docs/decisoes/` + `docs/arquitetura.md` + `docs/site.md` +
  `docs/operacao.md` + `.agent-work/` (local) + `.gitignore`.
- **D-015 (2026-12-30)** Títulos grandes da home (h1 e h2) em Anton maiúsculo, como nas páginas de `guias/`,
  em vez de Inter Tight 800 (altera esse ponto do D-002). Títulos menores (cartões dos temas, episódios, FAQ) e
  texto seguem em Inter Tight. Linhas mais longas preenchendo a coluna,
  entrelinha 1,08 e tamanho calculado pela linha mais longa (`--fit` em cada título do `index.html`; título novo
  ou texto alterado precisa de novo valor). Escolha do Nélio em 2026-12-30.

- **D-016 (2026-12-31)** Home alinhada à versão atual do NEXORA (pedido do Nélio): marca-texto recortada à mão e
  menor que o texto no fundo claro; no fundo escuro o destaque é texto lime sem bloco (altera o marca-texto do
  D-015); etiqueta violeta do hero em pílula; datas dos episódios e rótulo do rodapé em Inter Tight (o NEXORA deixa
  a JetBrains Mono para prompt e código). Regras só de post (um acento por slide, pílula em maiúsculas, avatar) não
  valem para o site. No mesmo dia o Nélio autorizou levar só o visual (marca-texto e etiquetas, sem tocar no texto)
  às páginas `/guias/widget` e `/guias/grill-me`, como exceção à D-012, que segue valendo para o resto.
  Depois de publicado, o Nélio pediu a marca-texto também no título do topo (hero), mesmo no fundo escuro, com o
  bloco cobrindo as letras inteiras. Os outros títulos em fundo escuro seguem só em texto lime.
  No `/guias/grill-me` a marca-texto fica atrás do título inteiro, "Grill Me" (pedido dele).

---

## Decisões rejeitadas
- **R-001** Grade com os últimos posts do Instagram → exige conta profissional, app na Meta e token que vence
  em 60 dias; o Nélio preferiu só o botão de seguir. (2026-12-18)
- **R-002** Puxar artigos do LinkedIn automaticamente → o LinkedIn não libera posts de perfil pessoal para
  terceiros e não tem RSS; raspagem quebra e vai contra os termos. (2026-12-18)
- **R-003** Formulário de contato → o Nélio prefere o contato direto pelo WhatsApp, mais simples. (2026-12-18)
- **R-004** Faixa de redes com fundo lime inteiro → contraste ruim na avaliação do Nélio. (2026-12-18)

---

## Problemas e lições
Formato: problema → causa → regra que ficou.

- **P-01 (2026-12-18)** Spotify for Creators recusou o feed do podcast → o feed do muse.ai não traz autor nem
  e-mail do dono. Regra: submeter aos diretórios só o espelho `/podcast/feed.xml`, nunca a URL de origem.
- **P-03 (2026-12-18)** A zona DNS do registro.br não aceitou edição logo depois de ativar o modo avançado →
  o painel deixa o domínio "em transição" por cerca de 30 min. Regra: ative o modo avançado, espere e só depois
  crie os registros. A Vercel validou cerca de 1h50 depois de salvar: não refaça os registros nesse intervalo.
- **P-04 (2026-12-18)** O agente na nuvem não conseguiu abrir o domínio novo nem consultar DNS público →
  a rede dele só libera hosts permitidos. Regra: confira o domínio pelo Chrome do Nélio ou peça a ele.
- **P-02 (2026-12-18)** O app Claude no GitHub não tinha acesso ao repositório novo → instalação com acesso
  a repositórios selecionados. Regra: repositório novo precisa ser adicionado em Repository access do app.
