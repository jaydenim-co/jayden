/* JAYDEN — Christmas mood: snowfall + string lights (auto-off after Jan 7) */
(function () {
  if (window.__xmas) return; window.__xmas = 1;
  var now = new Date(), end = new Date('2027-01-08T00:00:00');
  if (now > end) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go() {
    var css = document.createElement('style');
    css.textContent =
      '.xm-lights{position:fixed;top:0;left:0;right:0;height:26px;z-index:9998;pointer-events:none;display:flex;justify-content:space-around;overflow:hidden}' +
      '.xm-lights:before{content:"";position:absolute;left:-2%;right:-2%;top:-14px;height:24px;border-bottom:2px solid rgba(40,30,15,.55);border-radius:0 0 50% 50%/0 0 100% 100%}' +
      '.xm-lights i{position:relative;display:block;width:9px;height:14px;margin-top:7px;border-radius:50% 50% 45% 45%/60% 60% 40% 40%;animation:xmtw 2.4s ease-in-out infinite}' +
      '.xm-lights i:before{content:"";position:absolute;top:-4px;left:2px;width:5px;height:5px;border-radius:1px;background:#3b3324}' +
      '.xm-lights i:nth-child(4n+1){background:#ff4d4d;color:#ff4d4d}.xm-lights i:nth-child(4n+2){background:#ffd54a;color:#ffd54a;animation-delay:.6s}' +
      '.xm-lights i:nth-child(4n+3){background:#4dd17a;color:#4dd17a;animation-delay:1.2s}.xm-lights i:nth-child(4n){background:#5ab4ff;color:#5ab4ff;animation-delay:1.8s}' +
      '.xm-lights i:nth-child(odd){margin-top:9px}' +
      '@keyframes xmtw{0%,100%{opacity:1;box-shadow:0 2px 10px 2px currentColor}50%{opacity:.45;box-shadow:0 0 3px 0 currentColor}}' +
      '.xm-snow{position:fixed;inset:0;width:100%;height:100%;z-index:9997;pointer-events:none}' +
      '@media (prefers-reduced-motion:reduce){.xm-lights i{animation:none}}';
    document.head.appendChild(css);
    var L = document.createElement('div'); L.className = 'xm-lights'; L.setAttribute('aria-hidden', 'true');
    var n = Math.max(10, Math.round(innerWidth / 38));
    for (var k = 0; k < n; k++) L.appendChild(document.createElement('i'));
    document.body.appendChild(L);
    if (reduce) return;
    var c = document.createElement('canvas'); c.className = 'xm-snow'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var x = c.getContext('2d'), W, H, dpr = Math.min(2, window.devicePixelRatio || 1), F = [];
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var count = W < 700 ? 55 : 110;
    function flake(top) { return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r: 1 + Math.random() * 2.6, s: .4 + Math.random() * 1.1, w: Math.random() * 6.28, a: .55 + Math.random() * .4 }; }
    for (var j = 0; j < count; j++) F.push(flake(false));
    var last = 0, run = true;
    document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run) requestAnimationFrame(tick); });
    function tick(t) {
      if (!run) return;
      var dt = Math.min(50, t - (last || t)) / 16.7; last = t;
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < F.length; i++) {
        var f = F[i]; f.w += .02 * dt; f.y += f.s * dt; f.x += Math.sin(f.w) * .45 * dt;
        if (f.y > H + 6) { F[i] = flake(true); continue; }
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283);
        x.fillStyle = 'rgba(232,240,250,' + f.a + ')'; x.shadowColor = 'rgba(80,100,135,.5)'; x.shadowBlur = 3; x.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
