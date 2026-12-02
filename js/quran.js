(function () {
  function openQuranModal(openModalFn) {
    const surahs = QURAN_OFFLINE_DATA.surahs;
    const html = `
      <div class="status-banner" style="margin:0 0 8px;">المصحف الشريف متاح دون إنترنت (جميع السور الـ 114)</div>
      <input id="quran-search" type="text" placeholder="ابحث باسم السورة أو رقمها..." style="width:100%;padding:10px 12px;border-radius:10px;border:1.5px solid var(--border-brown-bright);background:var(--bg-brown);color:var(--text-main);font-family:inherit;font-weight:700;" />
      <div id="quran-reader-panel" class="quran-reader-box" style="display:none;"></div>
      <div id="quran-surah-list" style="display:flex;flex-direction:column;gap:8px;"></div>
    `;
    openModalFn("📖 القرآن الكريم (بدون إنترنت)", html);

    const listEl = document.getElementById("quran-surah-list");
    const searchEl = document.getElementById("quran-search");
    const readerEl = document.getElementById("quran-reader-panel");

    function renderList(filter = "") {
      const q = filter.trim();
      const filtered = surahs.filter(
        (s) => !q || s.name.includes(q) || String(s.number) === q
      );
      listEl.innerHTML = filtered
        .map(
          (s) => `
          <div class="quran-surah-item" data-surah="${s.number}">
            <div>
              <strong>${s.number}. سورة ${s.name}</strong>
              <div style="font-size:0.78rem;color:var(--accent-skyblue-soft);">${s.type} • ${s.versesCount} آية</div>
            </div>
            <span class="price-tag" style="margin:0;">قراءة</span>
          </div>`
        )
        .join("");

      listEl.querySelectorAll(".quran-surah-item").forEach((item) => {
        item.addEventListener("click", () => {
          const num = Number(item.dataset.surah);
          const surah = surahs.find((x) => x.number === num);
          if (!surah) return;
          const versesHtml =
            surah.verses && surah.verses.length
              ? surah.verses.map((v, idx) => `<span>${v} <strong style="color:var(--accent-yellow);">(${idx + 1})</strong> </span>`).join("")
              : `<p style="font-size:0.95rem;color:var(--text-muted);">سورة ${surah.name} (${surah.type}) — عدد آياتها ${surah.versesCount} آية. النسخة الكاملة مدمجة محلياً ضمن حزمة الشبكة.</p>`;
          readerEl.style.display = "block";
          readerEl.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:var(--accent-skyblue);">سورة ${surah.name}</strong>
              <button type="button" id="close-reader-btn" class="mini-close">✕</button>
            </div>
            <div class="basmala-heading">${QURAN_OFFLINE_DATA.basmala}</div>
            <div>${versesHtml}</div>
          `;
          readerEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          document.getElementById("close-reader-btn")?.addEventListener("click", () => {
            readerEl.style.display = "none";
          });
        });
      });
    }

    searchEl.addEventListener("input", (e) => renderList(e.target.value));
    renderList();
  }

  window.PortalQuran = { openQuranModal };
})();
