// GET /api/instagram
// Busca os últimos posts de @neliocastro pela API oficial do Instagram
// (Instagram API with Instagram Login). Precisa da variável de ambiente
// INSTAGRAM_ACCESS_TOKEN na Vercel: um token de longa duração de uma conta
// profissional (Criador de conteúdo ou Empresa). Sem token, o site mostra só
// o convite para seguir o perfil.

const LIMIT = 6;
const FIELDS = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";

module.exports = async function handler(req, res) {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) {
    res.setHeader("Cache-Control", "public, s-maxage=300");
    return res.status(200).json({ configured: false, posts: [] });
  }
  try {
    const url =
      "https://graph.instagram.com/me/media?fields=" + FIELDS +
      "&limit=" + LIMIT + "&access_token=" + encodeURIComponent(token);
    const r = await fetch(url);
    if (!r.ok) throw new Error("instagram respondeu " + r.status);
    const json = await r.json();
    const posts = (json.data || []).map((p) => ({
      id: p.id,
      caption: (p.caption || "").slice(0, 200),
      type: p.media_type,
      image: p.media_type === "VIDEO" ? p.thumbnail_url || p.media_url : p.media_url,
      link: p.permalink,
      date: p.timestamp,
    })).filter((p) => p.image && p.link);
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json({ configured: true, posts });
  } catch (err) {
    res.setHeader("Cache-Control", "public, s-maxage=300");
    res.status(502).json({ configured: true, posts: [], error: "Não foi possível ler o Instagram." });
  }
};
