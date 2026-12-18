// Podcast Resumo de IA: episódios vindos de /api/podcast (feed RSS lido no servidor).
(function () {
  var title = document.getElementById("ep-title");
  var meta = document.getElementById("ep-meta");
  var audio = document.getElementById("ep-audio");
  var list = document.getElementById("ep-list");
  var feedLink = document.getElementById("podcast-feed");
  if (!title) return;

  function fmtDate(str) {
    var d = new Date(str);
    if (isNaN(d)) return "";
    return d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  }
  function fmtDur(str) {
    if (!str) return "";
    if (/^\d+$/.test(str)) {
      var s = Number(str), m = Math.round(s / 60);
      return m + " min";
    }
    var p = str.split(":").map(Number);
    if (p.length === 3) return (p[0] * 60 + p[1]) + " min";
    if (p.length === 2) return p[0] + " min";
    return str;
  }
  function metaText(ep) {
    return [fmtDate(ep.date), fmtDur(ep.duration)].filter(Boolean).join(" · ");
  }
  function show(ep, btn, autoplay) {
    title.textContent = ep.title;
    meta.textContent = metaText(ep);
    if (ep.audio) {
      audio.src = ep.audio;
      audio.hidden = false;
      if (autoplay) audio.play().catch(function () {});
    }
    Array.prototype.forEach.call(list.querySelectorAll(".ep-btn"), function (b) {
      b.setAttribute("aria-current", b === btn ? "true" : "false");
    });
  }
  function fallback() {
    title.textContent = "Novos episódios toda manhã, de segunda a sexta.";
    meta.textContent = "Assine o feed para ouvir no seu app de podcast.";
  }

  fetch("/api/podcast")
    .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
    .then(function (data) {
      if (data.feed && feedLink) feedLink.href = data.feed;
      var eps = data.episodes || [];
      if (!eps.length) return fallback();
      eps.forEach(function (ep, i) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.className = "ep-btn";
        b.innerHTML = '<span class="play" aria-hidden="true">▶</span><span><span class="t"></span><span class="d"></span></span>';
        b.querySelector(".t").textContent = ep.title;
        b.querySelector(".d").textContent = metaText(ep);
        b.setAttribute("aria-label", "Ouvir: " + ep.title);
        b.addEventListener("click", function () { show(ep, b, true); });
        li.appendChild(b);
        list.appendChild(li);
        if (i === 0) show(ep, b, false);
      });
    })
    .catch(fallback);
})();
