// Testes da página inicial (index.html e styles.css). Rodar: node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const raiz = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
const css = fs.readFileSync(path.join(raiz, "styles.css"), "utf8");

test("C-19: cabeçalho tem ícones de Instagram e LinkedIn ao lado de Contratar palestra", () => {
  const header = html.match(/<header class="site-header"[\s\S]*?<\/header>/)[0];
  const acoes = header.match(/<div class="header-actions">[\s\S]*?<\/div>/)[0];
  const links = [...acoes.matchAll(/<a class="icon-link" ([^>]*)>/g)].map((m) => m[1]);
  assert.equal(links.length, 2);
  assert.ok(links[0].includes('href="https://www.instagram.com/neliocastro/"'));
  assert.ok(links[1].includes('href="https://www.linkedin.com/in/neliocastro/"'));
  for (const a of links) {
    assert.ok(a.includes('target="_blank"') && a.includes('rel="noopener"'));
    assert.ok(/aria-label="[^"]+"/.test(a));
  }
  assert.ok(acoes.indexOf("icon-link") < acoes.indexOf("Contratar palestra"));
  // No celular (até 440 px) os ícones continuam visíveis; só somem abaixo de 330 px.
  const celular = css.match(/@media \(max-width: 440px\) \{[\s\S]*?\n\}/)[0];
  assert.ok(!/icon-link[^}]*display:\s*none/.test(celular));
});

// ---- Seção Podcast (D-014) ----
const { pickEpisodes, shorten } = require("../main.js");
const secao = html.match(/<section id="podcast"[\s\S]*?<\/section>/)[0];
const SPOTIFY = "https://open.spotify.com/show/5sxLMiF1CgZj4JcHJIzVu1";
const APPLE = "https://podcasts.apple.com/us/podcast/resumo-de-ia-por-nélio-castro/id6848936711";
const YOUTUBE = "https://www.youtube.com/playlist?list=PLCTRTXWdTjjI";

test("C-20: seção Podcast tem título, texto, logo e os três botões em ordem, em nova aba", () => {
  assert.ok(secao.includes("<mark>Resumo de IA</mark>") && secao.includes("por Nélio Castro"));
  assert.ok(secao.includes("Os destaques do mundo da IA, de segunda a sexta, com a curadoria de Nélio Castro. Direto ao ponto, sem complicar."));
  assert.ok(secao.includes('src="/img/resumo-de-ia-v7.webp"'));
  assert.ok(fs.existsSync(path.join(raiz, "img", "resumo-de-ia-v7.webp")));
  const botoes = [...secao.matchAll(/<a class="btn[^"]*" href="([^"]+)" target="_blank" rel="noopener"[^>]*>[\s\S]*?<\/svg> ([^<]+)<\/a>/g)]
    .map((m) => [m[1], m[2].trim()]);
  assert.deepEqual(botoes, [
    [SPOTIFY, "Seguir no Spotify"],
    [APPLE, "Seguir no Apple Podcasts"],
    [YOUTUBE, "Seguir no YouTube Podcasts"],
  ]);
});

test("C-21: player do Spotify embutido com largura fluida", () => {
  assert.match(secao, /<iframe[^>]*src="https:\/\/open\.spotify\.com\/embed\/show\/5sxLMiF1CgZj4JcHJIzVu1\?utm_source=generator"[^>]*width="100%"[^>]*height="352"/);
  assert.match(secao, /<iframe[^>]*title="[^"]+"/);
  assert.match(css, /\.spotify-embed iframe \{[^}]*width: 100%;[^}]*max-width: 100%/);
  assert.match(css, /\.podcast \{[^}]*minmax\(0,/);
});

test("C-22: lista de episódios sem episódio escrito à mão, escondida até o feed carregar", () => {
  assert.match(secao, /<div class="ep-card" id="podcast-episodes" hidden>/);
  assert.match(secao, /<ol class="ep-list" id="ep-list"><\/ol>/);
  const js = fs.readFileSync(path.join(raiz, "main.js"), "utf8");
  assert.ok(js.includes('fetch("/podcast/feed.xml")'));
});

test("C-23: mostra os 2 episódios mais recentes, do novo para o antigo, com descrição curta", () => {
  const dia = (d) => `${d} Dec 2026 10:00:00 +0000`;
  const itens = [10, 11, 14, 15, 16, 17, 18].map((d) => ({
    title: "Resumo de IA - " + d + " de dezembro",
    date: dia(d),
    description: "<p>Texto " + "longo ".repeat(60) + "</p>",
    audio: "https://muse.ai/ep-" + d + ".mp3",
  }));
  const eps = pickEpisodes(itens);
  assert.equal(eps.length, 2);
  assert.deepEqual(eps.map((e) => e.title.match(/\d+/)[0]), ["18", "17"]);
  assert.equal(eps[0].url, "https://muse.ai/ep-18.mp3");
  assert.ok(eps[0].description.length <= 161 && eps[0].description.endsWith("…"));
  assert.ok(!eps[0].description.includes("<p>"));
  // Link do episódio, quando existir, vale mais que o áudio; item sem link https fica fora.
  const outros = pickEpisodes([
    { title: "A", date: dia(1), link: "https://exemplo.com/a", audio: "https://x/a.mp3" },
    { title: "B", date: dia(2), audio: "javascript:alert(1)" },
  ]);
  assert.deepEqual(outros.map((e) => e.url), ["https://exemplo.com/a"]);
  assert.equal(shorten("curto", 160), "curto");
  // Título repetido no começo da descrição sai.
  const [rep] = pickEpisodes([{ title: "Resumo de IA - 18 de dezembro", date: dia(18), description: "Resumo de IA - 18 de dezembro Neste episódio, a Huawei.", audio: "https://x/18.mp3" }]);
  assert.equal(rep.description, "Neste episódio, a Huawei.");
});

test("C-24: feed vazio ou com falha não quebra (lista vazia)", () => {
  assert.deepEqual(pickEpisodes([]), []);
  assert.deepEqual(pickEpisodes(undefined), []);
});

test("C-25: menu leva ao Podcast e o rodapé tem Spotify, Apple Podcasts e YouTube", () => {
  assert.ok(html.includes('<li><a href="#podcast">Podcast</a></li>'));
  const rodape = html.match(/<footer[\s\S]*?<\/footer>/)[0];
  for (const url of [SPOTIFY, APPLE, YOUTUBE]) {
    assert.ok(rodape.includes(`href="${url}" target="_blank" rel="noopener"`), url);
  }
});

test("C-26: textos da seção e do rodapé sem travessão", () => {
  const rodape = html.match(/<footer[\s\S]*?<\/footer>/)[0];
  assert.ok(!/[—–]/.test(secao + rodape));
});

test("C-30: marca-texto recortada só no fundo claro; no escuro o destaque é texto lime", () => {
  assert.match(css, /\.headline mark::before \{[^}]*clip-path: polygon\(/);
  assert.match(css, /\[data-theme="dark"\] \.headline mark \{ color: var\(--accent-text\); \}/);
  assert.match(css, /\[data-theme="dark"\] \.headline mark::before \{ content: none; \}/);
  assert.ok(!css.includes("JetBrains") && !html.includes("JetBrains"));
  assert.match(css, /\.hero \.headline mark::before \{ content: ""; inset: -0\.06em/);
});

test("C-31: guias seguem o mesmo destaque do NEXORA e não usam fonte mono nas etiquetas", () => {
  for (const g of ["widget", "grill-me"]) {
    const p = fs.readFileSync(path.join(raiz, "guias", g, "index.html"), "utf8");
    assert.match(p, /h1 \.hl::before\{[^}]*clip-path:polygon\(/);
    assert.match(p, /\.closing h2 \.hl\{color:var\(--lime\)\}/);
    assert.ok(!p.includes("JetBrains"));
  }
});
