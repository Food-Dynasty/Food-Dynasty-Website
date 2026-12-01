/**
 * Light snowfall over the Christmas banner (Christmas season only).
 * Kept cheap on purpose: a few dozen flakes on one canvas, paused while the
 * banner is off screen or the tab is hidden, and skipped entirely for
 * visitors who prefer reduced motion.
 */
"use strict";

(function () {
  if (document.documentElement.dataset.season !== "christmas") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const banner = document.querySelector(".hero-xmas");
  if (!banner) return;

  const canvas = document.createElement("canvas");
  canvas.className = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  banner.insertBefore(canvas, banner.firstChild);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let flakes = [];
  let running = false;
  let onScreen = true;
  let last = 0;

  function makeFlake(anywhere) {
    const size = 1 + Math.random() * 2.6;           // radius in px: small and soft
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -10,
      r: size,
      speed: 18 + size * 14 + Math.random() * 10,   // px per second: bigger flakes fall faster
      drift: Math.random() * Math.PI * 2,           // where it is in its side-to-side sway
      sway: 0.4 + Math.random() * 0.8,
      alpha: 0.45 + Math.random() * 0.45
    };
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = banner.clientWidth;
    height = banner.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // About one flake per 9,000 square pixels: ~40 on a phone, ~110 on a big screen
    const count = Math.max(30, Math.min(120, Math.round(width * height / 9000)));
    flakes = Array.from({ length: count }, function () { return makeFlake(true); });
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);  // seconds since last frame (capped after a pause)
    last = now;
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.y += f.speed * dt;
      f.drift += f.sway * dt;
      f.x += Math.sin(f.drift) * 12 * dt;
      if (f.y - f.r > height) Object.assign(f, makeFlake(false));
      if (f.x < -5) f.x = width + 5;
      if (f.x > width + 5) f.x = -5;
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "#fffaf0";
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  function update() {
    const shouldRun = onScreen && !document.hidden;
    if (shouldRun && !running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    } else if (!shouldRun) {
      running = false;
    }
  }

  resize();
  window.addEventListener("resize", function () {
    clearTimeout(resize.timer);
    resize.timer = setTimeout(resize, 200);
  });
  document.addEventListener("visibilitychange", update);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      update();
    }).observe(banner);
  }
  update();
})();
