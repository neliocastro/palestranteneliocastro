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
