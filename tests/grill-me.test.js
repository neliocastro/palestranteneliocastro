// Testes da página de campanha /guias/grill-me. Rodar: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "guias", "grill-me", "index.html"), "utf8");
const visivel = html.replace(/<style>[\s\S]*?<\/style>/, "");

test("C-27: /guias/grill-me tem título, prompt completo e botão de copiar com confirmação", () => {
  assert.ok(html.includes("<title>Grill Me | @neliocastro</title>"));
  assert.ok(html.includes('rel="canonical" href="https://palestranteneliocastro.com.br/guias/grill-me"'));
  assert.ok(html.includes('id="prompt-grill"'));
  assert.ok(html.includes('data-copy-from="prompt-grill"'));
  assert.ok(html.includes("<span>Copiar prompt</span>"));
  assert.ok(html.includes("'Copiado'"));
});

test("C-28: os cinco botões de fechamento usam os links oficiais", () => {
  for (const [href, rotulo] of [
    ["https://www.instagram.com/neliocastro", "Seguir no Instagram"],
    ["https://www.linkedin.com/in/neliocastro", "Seguir no LinkedIn"],
    ["https://open.spotify.com/show/5sxLMiF1CgZj4JcHJIzVu1", "Seguir no Spotify"],
    ["https://podcasts.apple.com/us/podcast/resumo-de-ia-por-nélio-castro/id6848936711", "Seguir no Apple Podcasts"],
    ["https://www.youtube.com/playlist?list=PLCTRTXWdTjjI", "Seguir no YouTube Podcasts"],
  ]) {
    assert.ok(html.includes(`href="${href}"`), href);
    assert.ok(html.includes(`<span>${rotulo}</span>`), rotulo);
  }
});

test("C-29: analytics uma vez, sem travessão e sem WhatsApp", () => {
  assert.equal((html.match(/\/_vercel\/insights\/script\.js/g) || []).length, 1);
  assert.ok(!/[—–]/.test(visivel));
  assert.ok(!/wa\.me|\b55\d{10,11}\b/.test(visivel));
});
