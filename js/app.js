(function () {
  const masterBtn = document.getElementById("master-toggle-btn");
  const masterText = document.getElementById("master-toggle-text");
  const toolbar = document.getElementById("action-toolbar");
  const hideToolbarBtn = document.getElementById("hide-toolbar-btn");

  const backdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.getElementById("close-modal-btn");

  const loginForm = document.getElementById("hotspot-login-form");
  const voucherInput = document.getElementById("voucher-code");
  const savedSelect = document.getElementById("saved-cards-select");
  const statusBanner = document.getElementById("login-status-banner");
  const speedInput = document.getElementById("selected-speed-input");

  function openModal(title, htmlContent) {
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    backdrop.classList.remove("is-hidden");
  }

  function closeModal() {
    backdrop.classList.add("is-hidden");
  }

  function setToolbarOpen(isOpen) {
    toolbar.classList.toggle("is-hidden", !isOpen);
    masterBtn.setAttribute("aria-expanded", String(isOpen));
    masterText.textContent = isOpen ? "إخفاء الأزرار" : "إظهار الأزرار";
  }

  masterBtn?.addEventListener("click", () => {
    const isCurrentlyHidden = toolbar.classList.contains("is-hidden");
    setToolbarOpen(isCurrentlyHidden);
  });

  hideToolbarBtn?.addEventListener("click", () => setToolbarOpen(false));
  closeModalBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  // Toolbar actions
  document.getElementById("btn-cycle-theme")?.addEventListener("click", () => {
    const msg = window.PortalTheme.cycleTheme();
    statusBanner.textContent = `🎨 تم تغيير اللون إلى: ${msg}`;
  });

  document.getElementById("btn-toggle-daynight")?.addEventListener("click", () => {
    const msg = window.PortalTheme.toggleDayNight();
    statusBanner.textContent = `🌓 ${msg}`;
  });

  document.getElementById("btn-toggle-snow")?.addEventListener("click", () => {
    const next = !window.PortalFX.isSnowActive();
    window.PortalFX.setSnow(next);
    statusBanner.textContent = next ? "❄️ تم تشغيل تساقط الثلج" : "❄️ تم إيقاف تساقط الثلج";
  });

  document.getElementById("btn-open-matches")?.addEventListener("click", () => {
    window.PortalMatches.openMatchesModal(openModal);
  });
  document.getElementById("banner-matches-btn")?.addEventListener("click", () => {
    window.PortalMatches.openMatchesModal(openModal);
  });

  document.getElementById("btn-open-quran")?.addEventListener("click", () => {
    window.PortalQuran.openQuranModal(openModal);
  });

  document.getElementById("btn-open-developer")?.addEventListener("click", () => {
    window.PortalDeveloper.openDeveloperModal(openModal);
  });

  // Prices modal
  document.getElementById("open-prices-btn")?.addEventListener("click", () => {
    const cards = WIFI_PACKAGES.map(
      (p) => `
        <div class="info-card">
          <h3>${p.name}</h3>
          <p style="font-size:0.84rem;color:var(--text-muted);">السعة: ${p.quota}</p>
          <p style="font-size:0.84rem;color:var(--text-muted);">الصلاحية: ${p.validity} • السرعة: ${p.speed}</p>
          <span class="price-tag">${p.price}</span>
        </div>`
    ).join("");
    openModal("💎 الباقات والأسعار", `<div class="info-grid">${cards}</div>`);
  });

  // Sales points modal
  document.getElementById("open-points-btn")?.addEventListener("click", () => {
    const cards = SALES_POINTS.map(
      (sp) => `
        <div class="info-card">
          <h3>📍 ${sp.name}</h3>
          <p style="font-size:0.85rem;color:var(--accent-skyblue-soft);margin-top:4px;">${sp.area}</p>
          <p style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">أوقات العمل: ${sp.hours}</p>
          <a href="tel:${sp.phone}" class="action-link-btn">📞 استفسار: ${sp.phone}</a>
        </div>`
    ).join("");
    openModal("📍 نقاط البيع المعتمدة", `<div class="info-grid">${cards}</div>`);
  });

  // Speed pills
  document.querySelectorAll(".speed-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".speed-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      if (speedInput) speedInput.value = pill.dataset.speed || "2 ميجا";
      statusBanner.textContent = `⚡ تم اختيار ${pill.dataset.speed}`;
    });
  });

  // Saved cards dropdown
  function refreshSavedCards() {
    const cards = PortalStorage.getSavedCards();
    savedSelect.innerHTML =
      `<option value="">-- اختر كرتاً محفوظاً (${cards.length}) --</option>` +
      cards.map((c) => `<option value="${c}">${c}</option>`).join("");
  }

  savedSelect?.addEventListener("change", () => {
    if (savedSelect.value) {
      voucherInput.value = savedSelect.value;
      statusBanner.textContent = `💾 تم اختيار الكرت: ${savedSelect.value}`;
    }
  });

  loginForm?.addEventListener("submit", (e) => {
    const code = voucherInput.value.trim();
    if (!code) {
      e.preventDefault();
      statusBanner.textContent = "⚠️ يرجى إدخال رمز الكرت أولاً";
      return;
    }
    PortalStorage.saveCard(code);
    refreshSavedCards();
    statusBanner.textContent = `⏳ جاري تسجيل الدخول بالكرت (${code}) بسرعة ${speedInput.value}...`;
  });

  // Clock & Hijri/Gregorian date
  function updateClock() {
    const now = new Date();
    const clockEl = document.getElementById("live-clock");
    const dateEl = document.getElementById("live-date-hijri");
    if (clockEl) clockEl.textContent = now.toLocaleTimeString("ar-YE");
    if (dateEl) {
      const greg = now.toLocaleDateString("ar-YE", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
      let hijri = "";
      try {
        hijri = " • " + new Intl.DateTimeFormat("ar-SA-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(now);
      } catch (_) {}
      dateEl.textContent = greg + hijri;
    }
  }

  refreshSavedCards();
  updateClock();
  setInterval(updateClock, 1000);
})();
