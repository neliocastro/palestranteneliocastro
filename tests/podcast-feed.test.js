// Testes do espelho do feed (api/podcast-feed.js). Rodar: node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const { fixFeed } = require("../api/podcast-feed.js");

const EMAIL = "dono@example.com";
const PUBLIC_URL = "https://palestranteneliocastro.com.br/podcast/feed.xml";

const COMPLETO = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd">
<channel>
<title>Resumo de IA</title>
<atom:link rel="self" type="application/rss+xml" href="https://origem.example/feed"/>
<itunes:author>Outro</itunes:author>
<itunes:owner><itunes:name>Outro</itunes:name></itunes:owner>
<item><title>Ep 2</title><itunes:author>Convidado</itunes:author><enclosure url="https://x/2.mp3" type="audio/mpeg" length="1"/></item>
<item><title>Ep 1</title><enclosure url="https://x/1.mp3" type="audio/mpeg" length="1"/></item>
</channel></rss>`;

const MINIMO = `<?xml version="1.0"?><rss version="2.0"><channel><title>T</title><item><title>E</title></item></channel></rss>`;

const head = (xml) => xml.slice(0, xml.search(/<item[\s>]/));
const items = (xml) => xml.slice(xml.search(/<item[\s>]/));
const count = (s, re) => (s.match(re) || []).length;

test("C-01: canal fica com um único itunes:author e itunes:owner, com e-mail", () => {
  const out = head(fixFeed(COMPLETO, EMAIL));
  assert.equal(count(out, /<itunes:author>/g), 1);
  assert.equal(count(out, /<itunes:owner>/g), 1);
  assert.ok(out.includes("<itunes:author>Nélio Castro</itunes:author>"));
  assert.ok(out.includes("<itunes:email>" + EMAIL + "</itunes:email>"));
});

test("C-02: episódios saem idênticos à origem", () => {
  assert.equal(items(fixFeed(COMPLETO, EMAIL)), items(COMPLETO));
  assert.equal(items(fixFeed(MINIMO, EMAIL)), items(MINIMO));
});

test("C-03: atom:link self aponta para a URL pública (troca ou cria)", () => {
  assert.match(head(fixFeed(COMPLETO, EMAIL)), new RegExp('<atom:link[^>]*href="' + PUBLIC_URL + '"'));
  const min = head(fixFeed(MINIMO, EMAIL));
  assert.match(min, new RegExp('<atom:link href="' + PUBLIC_URL + '" rel="self"'));
  assert.match(min, /<rss[^>]*xmlns:atom=/);
});

test("C-04: adiciona xmlns:itunes quando falta, sem duplicar quando existe", () => {
  assert.match(fixFeed(MINIMO, EMAIL), /<rss[^>]*xmlns:itunes="http:\/\/www\.itunes\.com\/dtds\/podcast-1\.0\.dtd"/);
  assert.equal(count(fixFeed(COMPLETO, EMAIL), /xmlns:itunes=/g), 1);
});

test("C-05: sem e-mail configurado, owner sai só com o nome", () => {
  const out = head(fixFeed(MINIMO, ""));
  assert.ok(out.includes("<itunes:owner><itunes:name>Nélio Castro</itunes:name></itunes:owner>"));
  assert.ok(!out.includes("<itunes:email>"));
});

test("C-09: idioma do canal vira pt-BR (troca ou insere), um só", () => {
  const com = fixFeed(COMPLETO.replace("<title>", "<language>en-us</language><title>"), EMAIL);
  assert.equal(count(head(com), /<language>/g), 1);
  assert.ok(head(com).includes("<language>pt-BR</language>"));
  assert.ok(!head(com).includes("en-us"));
  const sem = head(fixFeed(MINIMO, EMAIL));
  assert.ok(sem.includes("<channel><language>pt-BR</language>"));
});

test("C-10: categorias antigas saem e ficam só Technology e Business", () => {
  const velho = COMPLETO.replace("<title>", '<itunes:category text="News"><itunes:category text="Tech News"/></itunes:category><itunes:category text="Arts"/><title>');
  const out = head(fixFeed(velho, EMAIL));
  assert.equal(count(out, /<itunes:category\b/g), 2);
  assert.ok(out.includes('<itunes:category text="Technology"/><itunes:category text="Business"/>'));
  assert.ok(!/News|Arts|<\/itunes:category>/.test(out));
  assert.equal(items(fixFeed(velho, EMAIL)), items(velho));
});

const DESC_PADRAO = "Resumo diário do que saiu de mais importante em inteligência artificial, com a curadoria de Nélio Castro. Inovação, tecnologia, IA no ambiente corporativo e transformação digital. Siga @neliocastro no Instagram: https://www.instagram.com/neliocastro";
const COM_PLACEHOLDER = `<rss version="2.0"><channel><title>T</title>
<description>Todo dia, Alex e Lia, assistentes do Nélio Castro, resumem o que saiu de mais importante nas newsletters de inteligência artificial. Siga @neliocastro no Instagram.\n\nAI Generated</description>
<item><title>A</title><description>AI Generated</description><itunes:summary>AI Generated</itunes:summary></item>
<item><title>B</title><description>Texto real do episódio.\n\nAI Generated</description></item>
<item><title>C</title><description><![CDATA[AI Generated]]></description></item>
<item><title>D</title><description>Sem marcador nenhum.</description></item>
<item><title>E</title><description>Muse e Alex resumem as newsletters de IA de 10 de dezembro: Nano Banana 3. Veja nas newsletters de inteligência artificial.</description></item>
</channel></rss>`;

test("C-11: descrição só com 'AI Generated' vira o texto padrão (description e itunes:summary)", () => {
  const out = fixFeed(COM_PLACEHOLDER, EMAIL);
  assert.ok(out.includes("<description>" + DESC_PADRAO + "</description>"));
  assert.ok(out.includes("<itunes:summary>" + DESC_PADRAO + "</itunes:summary>"));
  assert.ok(out.includes("<description><![CDATA[" + DESC_PADRAO + "]]></description>"));
});

test("C-12: 'AI Generated' no fim de texto real é removido e o resto fica", () => {
  const out = fixFeed(COM_PLACEHOLDER, EMAIL);
  assert.ok(out.includes("<description>Texto real do episódio.</description>"));
  assert.ok(out.includes("<description>Sem marcador nenhum.</description>"));
  assert.ok(!out.includes("AI Generated"));
});

test("C-13: descrição do programa troca a frase de Alex e Lia", () => {
  const out = head(fixFeed(COM_PLACEHOLDER, EMAIL));
  assert.ok(!out.includes("Alex e Lia"));
  assert.ok(out.includes("<description>Todo dia, um resumo do que saiu de mais importante em inteligência artificial, com a curadoria de Nélio Castro. Siga @neliocastro no Instagram.</description>"));
});

test("C-14: o termo newsletter some das descrições, com as duas trocas pedidas", () => {
  const out = fixFeed(COM_PLACEHOLDER, EMAIL);
  assert.ok(!/newsletter/i.test(out));
  assert.ok(out.includes("Muse e Alex resumem o que saiu de mais importante em IA em 10 de dezembro: Nano Banana 3. Veja em inteligência artificial."));
});
