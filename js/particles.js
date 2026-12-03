/* Rede de partículas leve (pausa em aba oculta; respeita reduced-motion) */
(function () {
  "use strict";
  var cv = document.getElementById("fx");
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var w, h, dpr, pts = [], raf = null;

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(70, w * h / 22000));
    pts = [];
    for (var i = 0; i < n; i++) {
      pts.push({ x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i];
      if (!reduce) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
      }
      for (var j = i + 1; j < pts.length; j++) {
        var b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d < 18000) {
          ctx.strokeStyle = "rgba(255,23,68," + (0.22 * (1 - d / 18000)) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(255,70,100,.8)";
      ctx.fillRect(a.x - 1, a.y - 1, 2, 2);
    }
    if (!reduce) raf = requestAnimationFrame(draw);
  }

  function start() { if (!raf && !reduce) raf = requestAnimationFrame(draw); }
  function stop() { cancelAnimationFrame(raf); raf = null; }

  size(); draw(); start();
  var t;
  addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { size(); if (reduce) draw(); }, 150); });
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
})();
