// GET /api/podcast
// Lê o feed RSS do podcast Resumo de IA no servidor (sem problema de CORS)
// e devolve os episódios mais recentes em JSON. O feed pode ser trocado pela
// variável de ambiente PODCAST_FEED_URL na Vercel, sem mexer no código.

const DEFAULT_FEED =
  "https://muse.ai/podcasts/feed/1479207105279081/8e5b3f41-c4fb-4b20-9dc0-94bd25d9f7f1";
const MAX_EPISODES = 6;

function decode(str) {
  if (!str) return "";
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, "&")
    .trim();
}

function stripHtml(str) {
  return decode(str).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function tag(block, name) {
  const re = new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i");
  const m = block.match(re);
  return m ? m[1] : "";
}

function attr(block, name, attribute) {
  const re = new RegExp("<" + name + "\\s[^>]*" + attribute + "=[\"']([^\"']+)[\"']", "i");
  const m = block.match(re);
  return m ? decode(m[1]) : "";
}

function parseFeed(xml) {
  const channel = xml.split(/<item[\s>]/i)[0];
  const show = {
    title: stripHtml(tag(channel, "title")),
    description: stripHtml(tag(channel, "description")),
    link: decode(tag(channel, "link")),
    image: attr(channel, "itunes:image", "href") || decode(tag(tag(channel, "image"), "url")),
  };
  const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
  const episodes = items.slice(0, MAX_EPISODES).map((item) => ({
    title: stripHtml(tag(item, "title")),
    date: decode(tag(item, "pubDate")),
    duration: stripHtml(tag(item, "itunes:duration")),
    summary: stripHtml(tag(item, "itunes:summary") || tag(item, "description")).slice(0, 280),
    audio: attr(item, "enclosure", "url"),
    link: decode(tag(item, "link")),
    image: attr(item, "itunes:image", "href"),
  })).filter((e) => e.audio || e.link);
  return { show, episodes };
}

module.exports = async function handler(req, res) {
  const feedUrl = process.env.PODCAST_FEED_URL || DEFAULT_FEED;
  try {
    const r = await fetch(feedUrl, { headers: { "User-Agent": "palestranteneliocastro.com.br" } });
    if (!r.ok) throw new Error("feed respondeu " + r.status);
    const data = parseFeed(await r.text());
    data.feed = feedUrl;
    res.setHeader("Cache-Control", "public, s-maxage=1800, stale-while-revalidate=86400");
    res.status(200).json(data);
  } catch (err) {
    res.setHeader("Cache-Control", "public, s-maxage=300");
    res.status(502).json({ error: "Não foi possível ler o feed do podcast.", feed: feedUrl });
  }
};

module.exports.parseFeed = parseFeed;
