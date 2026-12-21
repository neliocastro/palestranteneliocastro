// Testes da página de campanha /guias/widget (guias/widget/index.html). Rodar: node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "guias", "widget", "index.html"), "utf8");
const vercel = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "vercel.json"), "utf8"));

test("C-15: /guias/widget tem o título da campanha e os botões de copiar prompt", () => {
  assert.ok(html.includes("<title>Widget no iOS com Claude | @neliocastro</title>"));
  assert.ok((html.match(/data-copy=/g) || []).length >= 5);
});

test("C-16: links do podcast na página de campanha são os oficiais", () => {
  assert.ok(html.includes('href="https://open.spotify.com/show/5sxLMiF1CgZj4JcHJIzVu1"'));
  assert.ok(html.includes('href="https://podcasts.apple.com/us/podcast/resumo-de-ia-por-nélio-castro/id6848936711"'));
  assert.ok(html.includes('href="https://www.youtube.com/playlist?list=PLCTRTXWdTjjI"'));
  assert.ok(html.includes("<span>Seguir no YouTube Podcasts</span>"));
  assert.ok(!html.includes("youtube.com/@palestranteneliocastro"));
  assert.ok(html.includes("https://www.youtube.com/watch?v=Vyf_xvsn4Os"));
  assert.ok(html.includes('rel="canonical" href="https://palestranteneliocastro.com.br/guias/widget"'));
});

test("C-17: contagem de acessos só pela página, sem número de WhatsApp escrito", () => {
  assert.equal((html.match(/\/_vercel\/insights\/script\.js/g) || []).length, 1);
  const home = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.ok(!home.includes("/_vercel/insights"), "a home não carrega analytics (evita contar em dobro)");
  assert.ok(!/wa\.me|\b55\d{10,11}\b/.test(html));
});

test("C-18: vercel.json mantém cleanUrls e o rewrite do feed", () => {
  assert.equal(vercel.cleanUrls, true);
  assert.ok(vercel.rewrites.some((r) => r.source === "/podcast/feed.xml" && r.destination === "/api/podcast-feed"));
});
