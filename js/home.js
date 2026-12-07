/* Ana sayfada öne çıkan modelleri ve hero görselini araç veri dizisinden üretir. */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('featured-vehicles');
  const heroImage = document.getElementById('hero-car-image');
  const heroRange = document.getElementById('hero-range');
  const heroRangeNote = document.getElementById('hero-range-note');
  const featuredVehicles = [...VEHICLES].sort((a, b) => a.order - b.order).slice(0, 3);

  if (container) container.innerHTML = featuredVehicles.map((vehicle) => Voltora.renderVehicleCard(vehicle)).join('');

  if (heroImage) {
    const heroVehicle = getVehicleById('tesla-model-y');
    if (heroVehicle) {
      heroImage.dataset.fallbackSrc = heroVehicle.fallbackImage;
      heroImage.src = heroVehicle.image;
      heroImage.alt = heroVehicle.imageAlt;
    }
    if (heroVehicle && heroRange) heroRange.textContent = heroVehicle.rangeDisplay;
    if (heroVehicle && heroRangeNote) heroRangeNote.textContent = `${heroVehicle.modelYear} ${heroVehicle.brand} ${heroVehicle.model} · WLTP`;
  }
});
