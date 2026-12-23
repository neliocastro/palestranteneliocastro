// Podcast Resumo de IA: os 2 episódios mais recentes, lidos do espelho do feed (/podcast/feed.xml).
// Episódio novo no feed aparece sozinho. Se o feed falhar, a lista fica escondida e a seção segue
// com os botões e o player do Spotify, sem mensagem de erro para o visitante.
(function (root) {
  var MAX = 2; // pedido do Nélio em 2026-12-19
  var DESC_MAX = 160;

  function clean(str) {
    return String(str || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Corta a descrição numa palavra inteira, perto de DESC_MAX caracteres.
  function shorten(str, max) {
    var s = clean(str);
    if (s.length <= max) return s;
    var cut = s.slice(0, max);
    var sp = cut.lastIndexOf(" ");
    if (sp > max * 0.6) cut = cut.slice(0, sp);
    return cut.replace(/[\s.,;:!?-]+$/, "") + "…";
  }

  // Recebe os itens do feed como objetos simples e devolve os MAX mais recentes, do novo para o antigo.
  // O feed de origem vem em ordem crescente de data, por isso a ordenação aqui.
  function pickEpisodes(items) {
    return (items || [])
      .map(function (it) {
        var time = Date.parse(it.date);
        var title = clean(it.title);
        var desc = clean(it.description);
        // Muitas descrições repetem o título no começo: tira para sobrar espaço ao texto.
        if (title && desc.indexOf(title) === 0) desc = desc.slice(title.length).replace(/^[\s.:,-]+/, "");
        return {
          title: title,
          time: isNaN(time) ? 0 : time,
          description: shorten(desc, DESC_MAX),
          url: it.link || it.audio || "",
        };
      })
      .filter(function (e) { return e.title && /^https:\/\//.test(e.url); })
      .sort(function (a, b) { return b.time - a.time; })
      .slice(0, MAX);
  }

  function fmtDate(time) {
    if (!time) return "";
    return new Date(time).toLocaleDateString("pt-BR", {
      day: "numeric", month: "long", year: "numeric", timeZone: "America/Bahia",
    });
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { pickEpisodes: pickEpisodes, shorten: shorten, fmtDate: fmtDate };
  }
  if (!root.document) return;

  var box = document.getElementById("podcast-episodes");
  var list = document.getElementById("ep-list");
  if (!box || !list) return;

  function text(el, name) {
    var n = el.getElementsByTagName(name)[0];
    return n ? n.textContent : "";
  }

  function readItems(xml) {
    var doc = new DOMParser().parseFromString(xml, "application/xml");
    if (doc.getElementsByTagName("parsererror").length) throw new Error("feed inválido");
    return Array.prototype.map.call(doc.getElementsByTagName("item"), function (item) {
      var enc = item.getElementsByTagName("enclosure")[0];
      return {
        title: text(item, "title"),
        date: text(item, "pubDate"),
        description: text(item, "description") || text(item, "itunes:summary"),
        link: text(item, "link").trim(),
        audio: enc ? enc.getAttribute("url") : "",
      };
    });
  }

  function render(eps) {
    eps.forEach(function (ep) {
      var li = document.createElement("li");
      li.className = "ep";
      var date = document.createElement("time");
      date.className = "ep-date";
      date.dateTime = new Date(ep.time || 0).toISOString().slice(0, 10);
      date.textContent = fmtDate(ep.time);
      var h = document.createElement("h4");
      h.className = "ep-title";
      h.textContent = ep.title;
      var p = document.createElement("p");
      p.className = "ep-desc";
      p.textContent = ep.description;
      var a = document.createElement("a");
      a.className = "ep-link";
      a.href = ep.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Ouvir episódio";
      a.setAttribute("aria-label", "Ouvir " + ep.title + " (abre em nova aba)");
      if (ep.time) li.appendChild(date);
      li.appendChild(h);
      if (ep.description) li.appendChild(p);
      li.appendChild(a);
      list.appendChild(li);
    });
    box.hidden = false;
  }

  fetch("/podcast/feed.xml")
    .then(function (r) { if (!r.ok) throw new Error("feed " + r.status); return r.text(); })
    .then(function (xml) {
      var eps = pickEpisodes(readItems(xml));
      if (eps.length) render(eps);
    })
    .catch(function () { /* feed fora do ar: a lista continua escondida */ });
})(typeof window !== "undefined" ? window : globalThis);
