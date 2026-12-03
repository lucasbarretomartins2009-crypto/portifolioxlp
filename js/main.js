(function () {
  "use strict";
  var list = window.PROJECTS || [];
  var root = document.getElementById("projetos");
  if (!root) return;

  var ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  list.forEach(function (p, i) {
    var card = el("article", "card");
    card.style.setProperty("--i", i);

    var media = el("div", "card-media");
    var img = new Image();
    img.src = p.cover; img.alt = p.coverAlt || p.name;
    img.width = 800; img.height = 400;
    img.loading = i === 0 ? "eager" : "lazy";
    img.decoding = "async";
    media.appendChild(img);
    media.appendChild(el("span", "card-num", p.id));
    media.appendChild(el("span", "card-cat", p.category));
    media.appendChild(el("i", "sweep"));

    var body = el("div", "card-body");
    body.appendChild(el("h2", "card-name", p.name));
    body.appendChild(el("p", "card-desc", p.description));

    var btn = el("a", "btn");
    btn.href = p.url;
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.setAttribute("aria-label", "Visitar projeto " + p.name + " (abre em nova aba)");
    btn.innerHTML = "<span>VISITAR PROJETO</span>" + ICON;
    body.appendChild(btn);

    card.appendChild(media);
    card.appendChild(body);
    root.appendChild(card);
  });

  /* Luz que segue o cursor dentro de cada card */
  root.addEventListener("pointermove", function (e) {
    var c = e.target.closest && e.target.closest(".card");
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px");
    c.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
})();
