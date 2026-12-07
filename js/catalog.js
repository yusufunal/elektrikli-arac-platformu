/* Katalog arama, sınıf filtresi, menzile göre sıralama, favoriler ve maliyet hesabı. */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('catalog-grid');
  const searchInput = document.getElementById('vehicle-search');
  const categoryFilter = document.getElementById('category-filter');
  const sortFilter = document.getElementById('sort-filter');
  const resultCount = document.getElementById('result-count');
  const emptyState = document.getElementById('empty-state');
  const favoritePreview = document.getElementById('favorite-preview');
  const favoritesGrid = document.getElementById('favorites-grid');
  const favoritesTotal = document.getElementById('favorites-total');

  if (!grid) return;

  function getVisibleVehicles() {
    const query = searchInput.value.trim().toLocaleLowerCase('tr-TR');
    const category = categoryFilter.value;
    const sort = sortFilter.value;
    let results = VEHICLES.filter((vehicle) => {
      const searchableText = `${vehicle.modelYear} ${vehicle.brand} ${vehicle.model} ${vehicle.edition} ${vehicle.category} ${vehicle.drive} ${vehicle.batteryLabel} ${vehicle.power} PS`.toLocaleLowerCase('tr-TR');
      const matchesSearch = !query || searchableText.includes(query);
      const matchesCategory = category === 'all' || vehicle.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sort === 'range-desc') results.sort((a, b) => b.range - a.range);
    else if (sort === 'range-asc') results.sort((a, b) => a.range - b.range);
    else if (sort === 'name-asc') results.sort((a, b) => `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`, 'tr'));
    else results.sort((a, b) => a.order - b.order);
    return results;
  }

  function renderCatalog() {
    const vehicles = getVisibleVehicles();
    resultCount.textContent = `${vehicles.length} araç listeleniyor`;
    grid.innerHTML = vehicles.map((vehicle) => Voltora.renderVehicleCard(vehicle)).join('');
    emptyState.hidden = vehicles.length > 0;
  }

  function renderFavorites() {
    const ids = Voltora.getFavorites();
    const favorites = ids.map((id) => getVehicleById(id)).filter(Boolean);
    favoritesTotal.textContent = `${favorites.length} araç`;

    if (favorites.length === 0) {
      favoritePreview.innerHTML = '<span class="favorite-empty">Henüz favori araç eklemedin.</span>';
      favoritesGrid.innerHTML = '<p class="favorite-list-empty">Favori listen şu an boş. Katalogdan kalp simgesine dokunarak araç ekleyebilirsin.</p>';
      return;
    }

    favoritePreview.innerHTML = favorites.slice(0, 3).map((vehicle) => `
      <a class="favorite-preview-item" href="arac-detay.html?id=${encodeURIComponent(vehicle.id)}">
        <img src="${Voltora.escapeHTML(vehicle.image)}" alt="" loading="lazy" data-fallback-image data-fallback-src="${Voltora.escapeHTML(vehicle.fallbackImage)}">
        <span>${Voltora.escapeHTML(vehicle.brand)} ${Voltora.escapeHTML(vehicle.model)}<small>${vehicle.range} km menzil</small></span>
      </a>`).join('');
    favoritesGrid.innerHTML = favorites.map((vehicle) => Voltora.renderVehicleCard(vehicle)).join('');
  }

  searchInput.addEventListener('input', renderCatalog);
  categoryFilter.addEventListener('change', renderCatalog);
  sortFilter.addEventListener('change', renderCatalog);
  document.getElementById('clear-filters').addEventListener('click', () => {
    searchInput.value = '';
    categoryFilter.value = 'all';
    sortFilter.value = 'recommended';
    renderCatalog();
  });
  window.addEventListener('favorites-changed', renderFavorites);

  // Şarj maliyeti = (tüketim / 100) × mesafe × elektrik birim fiyatı.
  const costForm = document.getElementById('cost-form');
  const costFeedback = document.getElementById('cost-feedback');
  const tripCost = document.getElementById('trip-cost');
  const costPerKm = document.getElementById('cost-per-km');
  const energyNeeded = document.getElementById('energy-needed');
  const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const decimal = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 });

  costForm.addEventListener('submit', (event) => {
    event.preventDefault();
    costFeedback.textContent = '';
    const price = Number(document.getElementById('energy-price').value);
    const consumption = Number(document.getElementById('consumption').value);
    const distance = Number(document.getElementById('distance').value);

    if (![price, consumption, distance].every(Number.isFinite) || price <= 0 || consumption <= 0 || distance <= 0) {
      costFeedback.textContent = 'Lütfen tüm alanlara sıfırdan büyük geçerli sayılar gir.';
      return;
    }
    if (price > 1000 || consumption > 100 || distance > 100000) {
      costFeedback.textContent = 'Girdiğin değerlerden biri izin verilen aralığın dışında.';
      return;
    }

    const energy = (consumption / 100) * distance;
    const total = energy * price;
    const perKm = total / distance;
    tripCost.textContent = currency.format(total);
    costPerKm.textContent = `${currency.format(perKm)} / km`;
    energyNeeded.textContent = `${decimal.format(energy)} kWh enerji`;
    Voltora.showToast('Şarj maliyeti hesaplandı.');
  });

  renderCatalog();
  renderFavorites();

  if (window.location.hash === '#favoriler') {
    document.getElementById('favoriler').scrollIntoView({ behavior: 'smooth' });
  }
  if (window.location.hash === '#hesaplayici') {
    document.getElementById('hesaplayici').scrollIntoView({ behavior: 'smooth' });
  }
});
