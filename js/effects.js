(function () {
  const canvas = document.getElementById("fx-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let flakes = [];
  let active = PortalStorage.getPref(PortalStorage.KEYS.SNOW, "true") === "true";
  let animId = null;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createFlakes(count = 55) {
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3.2 + 1.2,
      vy: Math.random() * 1.3 + 0.6,
      vx: Math.random() * 0.8 - 0.4,
      alpha: Math.random() * 0.65 + 0.3
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!active) {
      animId = null;
      return;
    }
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 242, 254, ${f.alpha})`;
      ctx.fill();

      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.015) * 0.25;

      if (f.y > canvas.height + 10) {
        f.y = -10;
        f.x = Math.random() * canvas.width;
      }
      if (f.x > canvas.width + 10) f.x = -10;
      if (f.x < -10) f.x = canvas.width + 10;
    }
    animId = requestAnimationFrame(draw);
  }

  function setSnow(enabled) {
    active = enabled;
    PortalStorage.setPref(PortalStorage.KEYS.SNOW, String(enabled));
    const label = document.getElementById("snow-label");
    if (label) label.textContent = enabled ? "إيقاف الثلج" : "تساقط الثلج";
    if (active && !animId) {
      resize();
      createFlakes();
      draw();
    } else if (!active) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  window.addEventListener("resize", resize);
  window.PortalFX = { setSnow, isSnowActive: () => active };

  resize();
  createFlakes();
  const label = document.getElementById("snow-label");
  if (label) label.textContent = active ? "إيقاف الثلج" : "تساقط الثلج";
  if (active) draw();
})();
