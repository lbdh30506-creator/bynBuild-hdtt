const PortalStorage = {
  KEYS: {
    CARDS: "wifi_portal_saved_cards_v1",
    THEME: "wifi_portal_theme_v1",
    DAYNIGHT: "wifi_portal_daynight_v1",
    SNOW: "wifi_portal_snow_v1"
  },
  getSavedCards() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.CARDS)) || [];
    } catch (_) {
      return [];
    }
  },
  saveCard(code) {
    if (!code) return;
    const current = this.getSavedCards();
    if (!current.includes(code)) {
      current.unshift(code);
      localStorage.setItem(this.KEYS.CARDS, JSON.stringify(current.slice(0, 12)));
    }
  },
  getPref(key, fallback) {
    return localStorage.getItem(key) || fallback;
  },
  setPref(key, value) {
    localStorage.setItem(key, value);
  }
};
