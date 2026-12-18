// GET /podcast/feed.xml  (rewrite em vercel.json para /api/podcast-feed)
// Espelho do feed RSS do podcast "Resumo de IA por Nélio Castro".
// Busca o feed original a cada acesso (com cache curto), injeta autor e
// e-mail do dono, idioma pt-BR e categorias no cabeçalho do canal e devolve o XML corrigido. Os
// episódios (<item>) só mudam nas descrições com "AI Generated". Sem parser: só substituição de
// texto no trecho antes do primeiro <item>.
//
// O e-mail do dono vem da variável de ambiente PODCAST_OWNER_EMAIL,
// configurada no painel da Vercel (Settings > Environment Variables).

const SOURCE_FEED =
  process.env.PODCAST_SOURCE_FEED ||
  "https://muse.ai/podcasts/feed/1479207105279081/8e5b3f41-c4fb-4b20-9dc0-94bd25d9f7f1";
const PUBLIC_URL = "https://palestranteneliocastro.com.br/podcast/feed.xml";
const AUTHOR = "Nélio Castro";
const ITUNES_NS = "http://www.itunes.com/dtds/podcast-1.0.dtd";
const ATOM_NS = "http://www.w3.org/2005/Atom";

function escapeXml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function ownerBlock(email) {
  return (
    "<itunes:author>" + AUTHOR + "</itunes:author>" +
    "<itunes:owner><itunes:name>" + AUTHOR + "</itunes:name>" +
    (email ? "<itunes:email>" + escapeXml(email) + "</itunes:email>" : "") +
    "</itunes:owner>"
  );
}

// Metadados que a Apple exige no canal: idioma pt-BR e duas categorias.
const LANGUAGE = "<language>pt-BR</language>";
const CATEGORIES = '<itunes:category text="Technology"/><itunes:category text="Business"/>';

// Descrições vindas da origem com o marcador "AI Generated".
const DEFAULT_DESC =
  "Resumo diário do que saiu de mais importante em inteligência artificial, com a curadoria de Nélio Castro. " +
  "Inovação, tecnologia, IA no ambiente corporativo e transformação digital. " +
  "Siga @neliocastro no Instagram: https://www.instagram.com/neliocastro";
const SHOW_DESC_OLD = /Todo dia, Alex e Lia, assistentes do Nélio Castro, resumem o que saiu de mais importante nas newsletters de inteligência artificial\./g;
const SHOW_DESC_NEW =
  "Todo dia, um resumo do que saiu de mais importante em inteligência artificial, com a curadoria de Nélio Castro.";
// Sem o termo "newsletter" nas descrições.
const NEWSLETTER_RULES = [
  [/resumem as newsletters de IA de/g, "resumem o que saiu de mais importante em IA em"],
  [/nas newsletters de inteligência artificial/g, "em inteligência artificial"],
];

// Aplica as regras a um <description> ou <itunes:summary> (texto puro ou CDATA).
function cleanDescription(inner) {
  const cdata = inner.match(/^(\s*<!\[CDATA\[)([\s\S]*?)(\]\]>\s*)$/);
  const pre = cdata ? cdata[1] : "";
  const post = cdata ? cdata[3] : "";
  let text = cdata ? cdata[2] : inner;
  if (/^\s*AI Generated\s*$/.test(text)) {
    text = DEFAULT_DESC; // só o placeholder: vira o texto padrão
  } else {
    text = text.replace(/\s*AI Generated\s*$/, ""); // placeholder no fim: remove
    text = text.replace(SHOW_DESC_OLD, SHOW_DESC_NEW);
    for (const [from, to] of NEWSLETTER_RULES) text = text.replace(from, to);
  }
  return pre + text + post;
}

function cleanDescriptions(xml) {
  return xml.replace(
    /(<(description|itunes:summary)\b[^>]*(?<!\/)>)([\s\S]*?)(<\/\2>)/gi,
    (_, open, _name, inner, close) => open + cleanDescription(inner) + close
  );
}

function fixFeed(xml, email) {
  // Separa o cabeçalho (até o primeiro <item>) dos episódios.
  const m = xml.match(/<item[\s>]/i);
  const cut = m ? m.index : xml.length;
  let head = xml.slice(0, cut);
  const items = xml.slice(cut);

  // 1. Remove itunes:author e itunes:owner existentes no cabeçalho.
  head = head
    .replace(/<itunes:author\b[^>]*\/>/gi, "")
    .replace(/<itunes:author\b[^>]*>[\s\S]*?<\/itunes:author>/gi, "")
    .replace(/<itunes:owner\b[^>]*\/>/gi, "")
    .replace(/<itunes:owner\b[^>]*>[\s\S]*?<\/itunes:owner>/gi, "");

  // 1b. Remove <language> e itunes:category existentes (inclusive categorias aninhadas).
  head = head
    .replace(/<language\b[^>]*\/>/gi, "")
    .replace(/<language\b[^>]*>[\s\S]*?<\/language>/gi, "")
    .replace(/<itunes:category\b[^>]*\/>/gi, "");
  let antes;
  do {
    antes = head;
    head = head.replace(/<itunes:category\b[^>]*>[\s\S]*?<\/itunes:category>/gi, "");
  } while (head !== antes);
  head = head.replace(/<\/itunes:category>/gi, "");

  // 2. Garante xmlns:itunes na tag <rss>.
  head = head.replace(/<rss\b[^>]*>/i, (tag) =>
    /xmlns:itunes\s*=/i.test(tag) ? tag : tag.replace(/<rss\b/i, '<rss xmlns:itunes="' + ITUNES_NS + '"')
  );

  // 3. Aponta o atom:link rel="self" para a URL pública (ou cria um, se não houver).
  let hasSelf = false;
  head = head.replace(/<atom:link\b[^>]*>/gi, (tag) => {
    if (!/\brel\s*=\s*["']self["']/i.test(tag)) return tag;
    hasSelf = true;
    return /\bhref\s*=/i.test(tag)
      ? tag.replace(/\bhref\s*=\s*(["'])[^"']*\1/i, 'href="' + PUBLIC_URL + '"')
      : tag.replace(/<atom:link\b/i, '<atom:link href="' + PUBLIC_URL + '"');
  });
  let selfLink = "";
  if (!hasSelf) {
    selfLink = '<atom:link href="' + PUBLIC_URL + '" rel="self" type="application/rss+xml"/>';
    head = head.replace(/<rss\b[^>]*>/i, (tag) =>
      /xmlns:atom\s*=/i.test(tag) ? tag : tag.replace(/<rss\b/i, '<rss xmlns:atom="' + ATOM_NS + '"')
    );
  }

  // 4. Insere idioma, autor, dono e categorias logo após a abertura de <channel>.
  head = head.replace(/<channel\b[^>]*>/i, (tag) => tag + LANGUAGE + ownerBlock(email) + CATEGORIES + selfLink);

  return cleanDescriptions(head) + cleanDescriptions(items);
}

module.exports = async function handler(req, res) {
  let xml;
  try {
    const r = await fetch(SOURCE_FEED, { headers: { "User-Agent": "podcast-feed-mirror/1.0" } });
    if (!r.ok) throw new Error("origem respondeu " + r.status);
    xml = await r.text();
    if (!/<channel\b/i.test(xml)) throw new Error("origem não parece um feed RSS");
  } catch (err) {
    res.statusCode = 502;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.end("Não foi possível buscar o feed de origem do podcast.");
  }
  const email = (process.env.PODCAST_OWNER_EMAIL || "").trim();
  if (!email) console.warn("PODCAST_OWNER_EMAIL não configurado: o feed sai sem itunes:email.");
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=300");
  res.end(fixFeed(xml, email));
};

module.exports.fixFeed = fixFeed;
