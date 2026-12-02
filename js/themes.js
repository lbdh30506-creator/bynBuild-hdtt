(function () {
  const THEMES = [
    { cls: "theme-brown-gold", label: "بني ورمادي وأزرق وأصفر" },
    { cls: "theme-ocean-amber", label: "أزرق سماوي وعنبر" },
    { cls: "theme-emerald-gold", label: "زمردي وذهبي وبني" },
    { cls: "theme-cocoa-crimson", label: "كاكاو وذهبي وأزرق" }
  ];

  let themeIndex = Number(PortalStorage.getPref(PortalStorage.KEYS.THEME, "0")) || 0;
  let isDay = PortalStorage.getPref(PortalStorage.KEYS.DAYNIGHT, "false") === "true";

  function applyState() {
    document.body.classList.remove(...THEMES.map((t) => t.cls));
    document.body.classList.add(THEMES[themeIndex % THEMES.length].cls);
    document.body.classList.toggle("mode-day", isDay);

    const ico = document.getElementById("daynight-ico");
    const lbl = document.getElementById("daynight-label");
    if (ico) ico.textContent = isDay ? "🌙" : "☀️";
    if (lbl) lbl.textContent = isDay ? "وضع الليل" : "وضع النهار";
  }

  function cycleTheme() {
    themeIndex = (themeIndex + 1) % THEMES.length;
    PortalStorage.setPref(PortalStorage.KEYS.THEME, String(themeIndex));
    applyState();
    return THEMES[themeIndex].label;
  }

  function toggleDayNight() {
    isDay = !isDay;
    PortalStorage.setPref(PortalStorage.KEYS.DAYNIGHT, String(isDay));
    applyState();
    return isDay ? "تم تفعيل وضع النهار" : "تم تفعيل وضع الليل";
  }

  window.PortalTheme = { cycleTheme, toggleDayNight };
  applyState();
})();
