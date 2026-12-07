/* Ortak JavaScript: tema, mobil menü, favoriler, kart bileşeni ve bildirimler. */
(function () {
  'use strict';

  const FAVORITES_KEY = 'voltora-favorites-v1';
  const THEME_KEY = 'voltora-theme-v1';

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      console.warn(`${key} okunamadı. Varsayılan değer kullanılacak.`, error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn(`${key} kaydedilemedi.`, error);
      return false;
    }
  }

  function getFavorites() {
    const saved = readStorage(FAVORITES_KEY, []);
    return Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : [];
  }

  function isFavorite(vehicleId) {
    return getFavorites().includes(vehicleId);
  }

  function updateFavoriteCounters() {
    const count = getFavorites().length;
    document.querySelectorAll('.favorite-count').forEach((element) => {
      element.textContent = String(count);
      element.setAttribute('aria-label', `${count} favori araç`);
    });
  }

  function showToast(message) {
    const region = document.querySelector('.toast-region');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3200);
  }

  function toggleFavorite(vehicleId) {
    const vehicle = getVehicleById(vehicleId);
    if (!vehicle) return false;

    const favorites = getFavorites();
    const exists = favorites.includes(vehicleId);
    const updated = exists ? favorites.filter((id) => id !== vehicleId) : [...favorites, vehicleId];
    const saved = writeStorage(FAVORITES_KEY, updated);

    updateFavoriteCounters();
    document.querySelectorAll(`[data-favorite-id="${vehicleId}"]`).forEach((button) => {
      button.classList.toggle('is-favorite', !exists);
      button.setAttribute('aria-pressed', String(!exists));
      button.setAttribute('aria-label', !exists ? `${vehicle.brand} ${vehicle.model} favorilerden çıkar` : `${vehicle.brand} ${vehicle.model} favorilere ekle`);
      const label = button.querySelector('.favorite-label');
      if (label) label.textContent = !exists ? 'Favorilerde' : 'Favorilere ekle';
      if (button.classList.contains('favorite-button')) button.textContent = !exists ? '♥' : '♡';
    });

    if (saved) {
      showToast(exists ? `${vehicle.model} favorilerinden çıkarıldı.` : `${vehicle.model} favorilerine eklendi.`);
    } else {
      showToast('Tarayıcı kaydı yapılamadı. Depolama ayarlarını kontrol et.');
    }
    window.dispatchEvent(new CustomEvent('favorites-changed'));
    return !exists;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function renderVehicleCard(vehicle) {
    const favorite = isFavorite(vehicle.id);
    return `
      <article class="vehicle-card">
        <div class="vehicle-image-wrap">
          <a href="arac-detay.html?id=${encodeURIComponent(vehicle.id)}" tabindex="-1" aria-hidden="true">
            <img src="${escapeHTML(vehicle.image)}" alt="${escapeHTML(vehicle.imageAlt)}" loading="lazy" data-fallback-image data-fallback-src="${escapeHTML(vehicle.fallbackImage)}">
          </a>
          <span class="vehicle-tag">${escapeHTML(vehicle.highlight)}</span>
          <button class="favorite-button ${favorite ? 'is-favorite' : ''}" type="button" data-favorite-id="${escapeHTML(vehicle.id)}" aria-pressed="${favorite}" aria-label="${escapeHTML(vehicle.brand)} ${escapeHTML(vehicle.model)} ${favorite ? 'favorilerden çıkar' : 'favorilere ekle'}">${favorite ? '♥' : '♡'}</button>
        </div>
        <div class="vehicle-card-body">
          <p class="vehicle-brand">${escapeHTML(vehicle.brand)} · ${escapeHTML(vehicle.edition)}</p>
          <h3><a href="arac-detay.html?id=${encodeURIComponent(vehicle.id)}">${escapeHTML(vehicle.model)}</a></h3>
          <div class="vehicle-year-line"><span>MODEL YILI ${vehicle.modelYear}</span><span>${escapeHTML(vehicle.drive)}</span></div>
          <div class="vehicle-specs">
            <div><strong>${vehicle.range.toLocaleString('tr-TR')}</strong><span>KM WLTP</span></div>
            <div><strong>${vehicle.battery.toLocaleString('tr-TR', { maximumFractionDigits: 1 })}</strong><span>kWh BATARYA</span></div>
            <div><strong>${vehicle.power.toLocaleString('tr-TR')}</strong><span>PS GÜÇ</span></div>
          </div>
          <div class="vehicle-extra-specs">
            <span>0–100 km/s <strong>${vehicle.acceleration.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} sn</strong></span>
            <span>Tüketim <strong>${vehicle.consumption.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} kWh/100 km</strong></span>
          </div>
          <div class="vehicle-card-footer"><span class="vehicle-class">${escapeHTML(vehicle.category)}</span><a class="subtle-link" href="arac-detay.html?id=${encodeURIComponent(vehicle.id)}">Teknik inceleme <span>↗</span></a></div>
        </div>
      </article>`;
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-theme', isDark);
    document.querySelectorAll('.theme-icon').forEach((icon) => {
      icon.textContent = isDark ? '☀' : '☾';
    });
    document.querySelectorAll('.theme-toggle').forEach((button) => {
      button.setAttribute('aria-label', isDark ? 'Aydınlık modu aç' : 'Karanlık modu aç');
      button.setAttribute('aria-pressed', String(isDark));
    });
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', isDark ? '#111b1d' : '#f5f7f3');
  }

  function initializeTheme() {
    const savedTheme = (() => {
      try { return localStorage.getItem(THEME_KEY); } catch (error) { return null; }
    })();
    const preferred = savedTheme || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(preferred);
    document.querySelectorAll('.theme-toggle').forEach((button) => {
      button.addEventListener('click', () => {
        const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
        applyTheme(nextTheme);
        try { localStorage.setItem(THEME_KEY, nextTheme); } catch (error) { showToast('Tema tercihi bu tarayıcıda saklanamadı.'); }
      });
    });
  }

  function initializeMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  function initializeGlobalInteractions() {
    document.addEventListener('click', (event) => {
      const favoriteButton = event.target.closest('[data-favorite-id]');
      if (favoriteButton) {
        toggleFavorite(favoriteButton.dataset.favoriteId);
      }
    });

    // Capture aşamasında dinlenir; böylece sonradan DOM'a eklenen kart görselleri de kapsanır.
    document.addEventListener('error', (event) => {
      const image = event.target;
      if (image instanceof HTMLImageElement && image.matches('[data-fallback-image]') && !image.dataset.fallbackUsed) {
        image.dataset.fallbackUsed = 'true';
        // Fotoğraf yüklenemezse aracın kendi yerel illüstrasyonu gösterilir.
        image.src = image.dataset.fallbackSrc || 'images/car-placeholder.svg';
      }
    }, true);

    document.querySelectorAll('.current-year').forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });
  }

  initializeTheme();
  initializeMenu();
  updateFavoriteCounters();
  initializeGlobalInteractions();

  // Sayfalara ortak yardımcıları sunar; her sayfa yalnızca ihtiyacı olanı kullanır.
  window.Voltora = {
    getFavorites,
    isFavorite,
    toggleFavorite,
    updateFavoriteCounters,
    showToast,
    renderVehicleCard,
    escapeHTML,
    readStorage,
    writeStorage
  };
})();
