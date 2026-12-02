(function () {
  function openMatchesModal(openModalFn) {
    const cardsHtml = LIVE_MATCHES.map(
      (m) => `
        <div class="info-card">
          <div style="font-size:0.78rem;color:var(--accent-skyblue-soft);font-weight:700;">${m.league} • ${m.status}</div>
          <h3 style="margin-top:6px;">${m.home} 🆚 ${m.away}</h3>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">الوقت: ${m.time}</p>
          <a href="${m.streamUrl}" target="_blank" rel="noopener noreferrer" class="action-link-btn">
            ⚽ مشاهدة البث المباشر
          </a>
        </div>`
    ).join("");

    openModalFn("⚽ مباشر المباريات والروابط", `<div class="info-grid">${cardsHtml}</div>`);
  }

  window.PortalMatches = { openMatchesModal };
})();
