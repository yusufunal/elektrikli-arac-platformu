/* Hakkında sayfası: site haritası kartları, teknoloji listesi ve SSS akordeonu.
 * Veriler dizi + nesne olarak tutulur, DOM'a fonksiyonlarla basılır (Hafta 8–9 konuları). */
document.addEventListener('DOMContentLoaded', () => {
  // --- Veri: sayfalar (dizi içinde nesneler) ---
  const pages = [
    { name: 'Ana Sayfa', file: 'index.html', text: 'Projeyi tanıtır, öne çıkan 3 modeli gösterir ve kullanıcıyı kataloğa yönlendirir.' },
    { name: 'Araç Kataloğu', file: 'katalog.html', text: 'Arama, sınıf filtresi, menzile göre sıralama, favori listesi ve şarj maliyeti hesaplayıcısı burada.' },
    { name: 'Araç İncelemesi', file: 'arac-detay.html?id=tesla-model-y', text: 'URL’deki id değerine göre seçilen aracın teknik özelliklerini ve kaynaklarını gösterir.' },
    { name: 'Test Sürüşü', file: 'test-surusu.html', text: 'Alan alan doğrulanan demo talep formu; hatalı veya boş girişte kullanıcıyı uyarır.' },
    { name: 'Hakkında', file: 'hakkinda.html', text: 'Amaç, kapsam, teknolojiler ve kaynak/yapay zekâ beyanı bu sayfadadır.' }
  ];
  const technologies = [
    { title: 'HTML5', text: 'header, nav, main, section, article, aside, footer ve form etiketleriyle semantik yapı.' },
    { title: 'CSS3', text: 'Harici style.css; CSS değişkenleri, Grid, Flexbox ve 3 farklı media query ile responsive tasarım.' },
    { title: 'JavaScript', text: 'Fonksiyonlar, VEHICLES dizisi, araç nesneleri, döngü/koşul, DOM ve olay yönetimi.' },
    { title: 'localStorage', text: 'Favori araçlar ve karanlık/aydınlık tema tercihi sayfa yenilense de korunur.' },
    { title: 'Git ve GitHub Pages', text: 'Sürüm kontrolü ve herkese açık canlı yayın.' }
  ];
  const faq = [
    { q: 'Test sürüşü formu gerçekten randevu oluşturuyor mu?', a: 'Hayır. Form bir ders projesi demosudur; veriler sunucuya gönderilmez ve saklanmaz.' },
    { q: 'Menzil değerleri neden aralık olarak veriliyor?', a: 'WLTP menzili jant ve donanıma göre değişir. Sıralama için aralığın alt değeri kullanılır.' },
    { q: 'Favorilerim nerede saklanıyor?', a: 'Tarayıcının localStorage alanında. Başka cihazda veya tarayıcıda görünmez.' },
    { q: 'Şarj maliyeti nasıl hesaplanıyor?', a: '(Tüketim ÷ 100) × mesafe × elektrik birim fiyatı. Şarj kayıpları ve istasyon ücretleri dahil değildir.' }
  ];

  const esc = Voltora.escapeHTML;

  // --- Site haritası: karta tıklayınca açıklama alanı değişir (click olayı) ---
  const map = document.getElementById('page-map');
  const detail = document.getElementById('page-map-detail');

  function showPage(index) {
    const page = pages[index];
    map.querySelectorAll('button').forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === index)));
    detail.innerHTML = `<p><strong>${esc(page.name)}</strong> — ${esc(page.text)}</p>
      <a class="subtle-link" href="${esc(page.file)}">Sayfayı aç <span>↗</span></a>`;
  }

  map.innerHTML = pages.map((page, i) =>
    `<button type="button" class="page-chip" role="listitem" data-index="${i}" aria-pressed="false"><span>${String(i + 1).padStart(2, '0')}</span>${esc(page.name)}</button>`
  ).join('');
  map.addEventListener('click', (event) => {
    const button = event.target.closest('.page-chip');
    if (button) showPage(Number(button.dataset.index));
  });
  showPage(0);

  // --- Teknoloji kartları ---
  document.getElementById('tech-grid').innerHTML = technologies.map((tech) =>
    `<article class="tech-card"><h3>${esc(tech.title)}</h3><p>${esc(tech.text)}</p></article>`
  ).join('');

  // --- SSS akordeonu: bir soru açılınca diğerleri kapanır ---
  const faqList = document.getElementById('faq-list');
  faqList.innerHTML = faq.map((item, i) => `
    <div class="faq-item">
      <button type="button" class="faq-question" aria-expanded="false" aria-controls="faq-a-${i}">${esc(item.q)}<span aria-hidden="true">+</span></button>
      <p class="faq-answer" id="faq-a-${i}" hidden>${esc(item.a)}</p>
    </div>`).join('');
  faqList.addEventListener('click', (event) => {
    const question = event.target.closest('.faq-question');
    if (!question) return;
    const willOpen = question.getAttribute('aria-expanded') !== 'true';
    faqList.querySelectorAll('.faq-question').forEach((btn) => {
      const open = btn === question && willOpen;
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('span').textContent = open ? '−' : '+';
      document.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
    });
  });
});
