/* URL'deki ?id= değerine göre model yılına ve versiyona özel teknik inceleme oluşturulur. */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('vehicle-detail');
  const relatedContainer = document.getElementById('related-vehicles');
  const params = new URLSearchParams(window.location.search);
  const vehicle = getVehicleById(params.get('id'));

  const safe = (value) => Voltora.escapeHTML(value ?? 'Belirtilmemiş');
  const formatNumber = (value, digits = 1) => value == null
    ? 'Belirtilmemiş'
    : Number(value).toLocaleString('tr-TR', { maximumFractionDigits: digits });
  const specRows = (items) => items.map(([label, value]) => `
    <div class="technical-row"><dt>${safe(label)}</dt><dd>${safe(value)}</dd></div>`).join('');

  if (!vehicle) {
    container.innerHTML = `
      <div class="empty-state">
        <span>⌕</span><h3>Bu araç bulunamadı.</h3>
        <p>Bağlantı hatalı olabilir veya model katalogda yer almıyor.</p>
        <a class="button button-primary" href="katalog.html">Araç kataloğuna dön <span>↗</span></a>
      </div>`;
    relatedContainer.innerHTML = VEHICLES.slice(0, 3).map((item) => Voltora.renderVehicleCard(item)).join('');
    return;
  }

  document.title = `${vehicle.brand} ${vehicle.model} ${vehicle.modelYear} Teknik İncelemesi | Voltora`;
  document.getElementById('breadcrumb-model').textContent = `${vehicle.brand} ${vehicle.model}`;
  document.getElementById('detail-test-link').href = `test-surusu.html?model=${encodeURIComponent(vehicle.id)}`;

  const favorite = Voltora.isFavorite(vehicle.id);
  const motorRows = [
    ['Model yılı', vehicle.modelYear],
    ['Versiyon / donanım', vehicle.edition],
    ['Gövde tipi', vehicle.body],
    ['Motor tipi ve yerleşimi', vehicle.motorType],
    ['Motor adedi', vehicle.motorCount ? `${vehicle.motorCount} adet` : null],
    ['Maksimum sistem gücü', `${formatNumber(vehicle.powerKw, 0)} kW / ${formatNumber(vehicle.power, 0)} PS`],
    ['Maksimum tork', `${formatNumber(vehicle.torque, 0)} Nm`],
    ['Çekiş sistemi', vehicle.drive]
  ];
  const batteryRows = [
    ['Batarya kimyası', vehicle.batteryType],
    ['Batarya kapasitesi', vehicle.batteryLabel || `${formatNumber(vehicle.battery)} kWh`],
    ['Kapasite notu', vehicle.batteryNote],
    ['AC şarj gücü', vehicle.acChargingNote || `${formatNumber(vehicle.acCharging)} kW`],
    ['Azami DC hızlı şarj gücü', `${formatNumber(vehicle.charging, 0)} kW`],
    ['Hızlı şarj süresi', vehicle.chargeTime]
  ];
  const performanceRows = [
    ['0–100 km/s hızlanma', `${formatNumber(vehicle.acceleration, 1)} saniye`],
    ['Maksimum hız', `${formatNumber(vehicle.topSpeed, 0)} km/s`],
    ['WLTP menzil', vehicle.rangeDisplay],
    ['Menzil ölçüm standardı', vehicle.rangeStandard],
    ['WLTP ortalama tüketim', `${formatNumber(vehicle.consumption, 1)} kWh / 100 km`]
  ];
  const dimensionRows = [
    ['Uzunluk × genişlik × yükseklik', vehicle.dimensions],
    ['Dingil mesafesi', vehicle.wheelbase ? `${formatNumber(vehicle.wheelbase, 0)} mm` : null],
    ['Boş ağırlık', vehicle.weight ? `${formatNumber(vehicle.weight, 0)} kg` : null],
    ['Bagaj bilgisi', vehicle.cargo],
    ['Koltuk sayısı', vehicle.seats ? `${vehicle.seats} kişi` : null]
  ];

  const allSources = [...(vehicle.sources || [])];
  if (vehicle.imagePage) {
    allSources.push({ label: `Araç görseli: ${vehicle.imageCredit || 'görsel kaynağı'}`, url: vehicle.imagePage });
  }

  container.innerHTML = `
    <div class="detail-hero-grid">
      <div class="detail-image">
        <img src="${safe(vehicle.image)}" alt="${safe(vehicle.imageAlt)}" data-fallback-image data-fallback-src="${safe(vehicle.fallbackImage)}" fetchpriority="high">
        <span class="detail-image-caption">${safe(vehicle.modelYear)} MODEL YILI · ${safe(vehicle.brand.toLocaleUpperCase('tr-TR'))}</span>
      </div>
      <div class="detail-copy">
        <p class="eyebrow"><span class="eyebrow-line"></span>${safe(vehicle.brand.toLocaleUpperCase('tr-TR'))} · ${safe(vehicle.edition.toLocaleUpperCase('tr-TR'))}</p>
        <div class="detail-model-year">MODEL YILI ${safe(vehicle.modelYear)} <span>•</span> ${safe(vehicle.category)}</div>
        <h1>${safe(vehicle.model)}<br><em>${safe(vehicle.edition)}.</em></h1>
        <p class="detail-subtitle">${safe(vehicle.summary)}</p>
        <div class="detail-labels"><span>${safe(vehicle.drive)}</span><span>${formatNumber(vehicle.power, 0)} PS / ${formatNumber(vehicle.powerKw, 0)} kW</span><span>${formatNumber(vehicle.battery, 1)} kWh batarya</span></div>
        <div class="detail-range-panel"><span class="range-emblem">↗</span><div><strong>${safe(vehicle.rangeDisplay)}</strong><small>${safe(vehicle.rangeStandard)} · katalog sıralaması ${formatNumber(vehicle.range, 0)} km değeriyle yapılır.</small></div></div>
        <div class="detail-actions"><a class="button button-primary" href="test-surusu.html?model=${encodeURIComponent(vehicle.id)}">Test sürüşü planla <span>↗</span></a><button class="detail-favorite ${favorite ? 'is-favorite' : ''}" data-favorite-id="${safe(vehicle.id)}" type="button" aria-pressed="${favorite}"><span class="favorite-label">${favorite ? '♥ Favorilerde' : '♡ Favorilere ekle'}</span></button></div>
      </div>
    </div>

    <section class="spec-section" aria-labelledby="spec-title">
      <p class="eyebrow">TEKNİK ÖZELLİKLER</p>
      <h2 id="spec-title">${safe(vehicle.modelYear)} modelini <em>yakından tanı.</em></h2>
      <div class="spec-grid">
        <div class="spec-item"><span>WLTP MENZİL</span><strong>${safe(vehicle.rangeDisplay)}</strong><small>${safe(vehicle.rangeStandard)}</small></div>
        <div class="spec-item"><span>BATARYA</span><strong>${safe(vehicle.batteryLabel || `${formatNumber(vehicle.battery)} kWh`)}</strong><small>${safe(vehicle.batteryType)}</small></div>
        <div class="spec-item"><span>MOTOR GÜCÜ</span><strong>${formatNumber(vehicle.power, 0)} PS</strong><small>${formatNumber(vehicle.powerKw, 0)} kW · ${formatNumber(vehicle.torque, 0)} Nm</small></div>
        <div class="spec-item"><span>DC HIZLI ŞARJ</span><strong>${formatNumber(vehicle.charging, 0)} kW</strong><small>Azami desteklenen güç</small></div>
      </div>

      <div class="technical-groups">
        <article class="technical-panel"><div class="technical-panel-heading"><span>01</span><div><p class="eyebrow">GÜÇ AKTARIMI</p><h3>Motor ve çekiş sistemi</h3></div></div><dl class="technical-list">${specRows(motorRows)}</dl></article>
        <article class="technical-panel"><div class="technical-panel-heading"><span>02</span><div><p class="eyebrow">ENERJİ</p><h3>Batarya ve şarj</h3></div></div><dl class="technical-list">${specRows(batteryRows)}</dl></article>
        <article class="technical-panel"><div class="technical-panel-heading"><span>03</span><div><p class="eyebrow">SÜRÜŞ</p><h3>Performans ve verimlilik</h3></div></div><dl class="technical-list">${specRows(performanceRows)}</dl></article>
        <article class="technical-panel"><div class="technical-panel-heading"><span>04</span><div><p class="eyebrow">BOYUTLAR</p><h3>Gövde ve kullanım alanı</h3></div></div><dl class="technical-list">${specRows(dimensionRows)}</dl></article>
      </div>

      <div class="detail-info-grid">
        <article class="info-panel"><p class="eyebrow">MODELİ TANI</p><h3>Genel bakış</h3><p>${safe(vehicle.description)}</p></article>
        <article class="info-panel"><p class="eyebrow">VERİ NOTU</p><h3>Değerler nasıl okunmalı?</h3><p>${safe(vehicle.technicalNote)} Gerçek menzil; hız, hava sıcaklığı, yol, lastik ve sürüş tarzına göre değişebilir. Maksimum şarj gücü her şarj oturumunda sürekli olarak görülmez.</p></article>
      </div>
      <section class="source-panel" aria-labelledby="source-title"><div><p class="eyebrow">KAYNAKÇA</p><h3 id="source-title">Teknik veriler ve görsel kaynakları</h3><p>Model yılı ve versiyon seçimiyle eşleştirilen teknik belgeler ve araç fotoğrafı:</p></div><ul>${allSources.map((source) => `<li><a href="${safe(source.url)}" target="_blank" rel="noopener noreferrer">${safe(source.label)} ↗</a></li>`).join('')}</ul></section>
      <p class="data-disclaimer">Bilgilendirme: Teknik özellikler belirtilen model yılı ve versiyon kaynaklarına göre derlenmiştir. Ülke, donanım, jant, yazılım ve üretim tarihi farkları nedeniyle değerler değişebilir. Batarya kapasitesi bazı üreticilerde brüt, nominal veya kullanılabilir olarak açıklanır; bu nedenle kaynakta açıklanmayan bir kapasite türü tahmin edilmemiştir. Satın alma öncesinde üreticinin güncel teknik föyü esas alınmalıdır.</p>
    </section>`;

  const related = VEHICLES.filter((item) => item.id !== vehicle.id)
    .sort((a, b) => Math.abs(a.range - vehicle.range) - Math.abs(b.range - vehicle.range)).slice(0, 3);
  relatedContainer.innerHTML = related.map((item) => Voltora.renderVehicleCard(item)).join('');
});
