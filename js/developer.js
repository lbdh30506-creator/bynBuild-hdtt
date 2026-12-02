(function () {
  function openDeveloperModal(openModalFn) {
    const html = `
      <div class="info-card" style="text-align:center;">
        <div style="font-size:2rem;">👨‍💻</div>
        <h3 style="font-size:1.15rem;">المهندس أبي المقداد الخوخي</h3>
        <p style="font-size:0.88rem;color:var(--accent-skyblue-soft);margin:6px 0;">
          مطور بوابات الشبكات اللاسلكية والأنظمة التفاعلية
        </p>
        <p style="font-size:0.9rem;color:var(--text-main);">
          رقم الاستفسار والدعم المباشر: <strong style="color:var(--accent-yellow);">771620853</strong>
        </p>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
          <a href="tel:771620853" class="action-link-btn">📞 اتصال مباشر</a>
          <a href="https://wa.me/967771620853" target="_blank" rel="noopener noreferrer" class="action-link-btn">💬 تواصل واتساب</a>
        </div>
      </div>
    `;
    openModalFn("🛠️ قسم المطور وحقوق الملكية", html);
  }

  window.PortalDeveloper = { openDeveloperModal };
})();
