# Voltora — Elektrikli Araç Keşif Platformu

> Web Programlama (MBLP213) dönem sonu projesi · İstanbul Arel Üniversitesi · 2026-2027 Güz
>
> 🔗 **Canlı site:** https://KULLANICIADI.github.io/elektrikli-arac-platformu/
> 📁 **Depo:** https://github.com/KULLANICIADI/elektrikli-arac-platformu
> 👤 **Öğrenci:** Adınız Soyadınız · Numaranız

## Amaç

Elektrikli otomobil araştıran kişiler menzil, batarya, güç ve şarj bilgilerini farklı sitelerde dağınık biçimde arıyor. **Voltora**, bu bilgileri tek katalogda toplar: kullanıcı modelleri arayıp filtreleyebilir, menzile göre sıralayabilir, favorilerine ekleyebilir, tahmini şarj maliyetini hesaplayabilir ve test sürüşü talep formunu doldurabilir.

- **Hedef kullanıcı:** İlk kez elektrikli araç araştıran bireysel kullanıcılar.
- **Kapsam:** 8 model, arama/filtre/sıralama, favoriler, maliyet hesaplayıcı, doğrulamalı demo form. Gerçek rezervasyon, ödeme ve sunucu bağlantısı kapsam dışıdır.

## Ekran görüntüleri

| Sayfa | Masaüstü | Mobil |
|---|---|---|
| Ana sayfa | ![Ana sayfa masaüstü](screenshots/ana-sayfa-masaustu.png) | ![Ana sayfa mobil](screenshots/ana-sayfa-mobil.png) |
| Araç kataloğu | ![Katalog masaüstü](screenshots/katalog-masaustu.png) | ![Katalog mobil](screenshots/katalog-mobil.png) |
| Araç incelemesi | ![İnceleme masaüstü](screenshots/arac-inceleme-masaustu.png) | ![İnceleme mobil](screenshots/arac-inceleme-mobil.png) |
| Test sürüşü formu | ![Form masaüstü](screenshots/test-surusu-masaustu.png) | ![Form mobil](screenshots/test-surusu-mobil.png) |
| Hakkında | ![Hakkında masaüstü](screenshots/hakkinda-masaustu.png) | ![Hakkında mobil](screenshots/hakkinda-mobil.png) |

## Sayfalar ve özellikler

| Sayfa | Dosya | Görevi |
|---|---|---|
| Ana sayfa | `index.html` | Tanıtım, öne çıkan 3 model, kataloğa yönlendirme |
| Araç kataloğu | `katalog.html` | Arama, sınıf filtresi, menzil sıralaması, favoriler, şarj maliyeti hesaplayıcısı |
| Araç incelemesi | `arac-detay.html` | URL'deki `?id=` değerine göre model/versiyona özel teknik inceleme |
| Test sürüşü | `test-surusu.html` | Alan alan doğrulanan demo talep formu |
| Hakkında | `hakkinda.html` | Amaç, kapsam, site haritası, teknolojiler, SSS, kaynak ve yapay zekâ beyanı |

Ortak özellikler: ortak menü ve alt bilgi, mobil hamburger menü, karanlık mod, bildirim (toast) mesajları, `localStorage` ile saklanan favoriler ve tema tercihi.

> **Form notu:** Test sürüşü formu bir ders projesi demosudur; gerçek rezervasyon oluşturmaz, veriyi sunucuya göndermez.
>
> **Veri notu:** Her araç belirli bir model yılı ve versiyona göre hazırlanmıştır. Menzil, tüketim ve şarj değerleri jant, donanım ve koşullara göre değişebilir; satın alma öncesi üreticinin güncel teknik föyüne bakılmalıdır.

## Katalogdaki model ve versiyonlar

| Model yılı | Araç / versiyon | Batarya bilgisi | Güç | WLTP menzil |
|---|---|---|---:|---:|
| 2025 | Tesla Model 3 Long Range AWD | 82 kWh nominal / 79 kWh kullanılabilir | 498 PS | 660–716 km |
| 2025 | Tesla Model Y Long Range AWD (Juniper) | 78,1 kWh nominal / 75 kWh kullanılabilir | 514 PS | 533–586 km |
| 2025 | Hyundai IONIQ 5 84 kWh Long Range AWD | 84 kWh üretici kapasitesi | 325 PS | 495–546 km |
| 2025 | Kia EV6 Elegance RWD 63 kWh | 63 kWh Türkiye MY25 teknik föyü | 170 PS | 428 km |
| 2024 | BYD SEAL AWD Excellence | 82,5 kWh Blade LFP | 530 PS | 520 km |
| 2026 | Renault Megane E-Tech Techno EV60 | 60 kWh üretici kapasitesi | 220 hp | 467 km |
| 2025 | BMW i4 eDrive40 | 83,9 kWh brüt / 81,3 kWh kullanılabilir | 340 PS | 600 km'ye kadar |
| 2025.5 | Volvo EX30 Single Motor Extended Range | 69 kWh nominal / 65 kWh kullanılabilir | 272 hp | 476 km'ye kadar |

Araç detay sayfası; model yılı, donanım seviyesi, motor tipi ve adedi, sistem gücü (kW/PS), tork (Nm), çekiş sistemi, batarya kimyası ve kapasitesi, AC/DC şarj güçleri, şarj süresi, 0–100 km/s hızlanma, maksimum hız, WLTP menzil/tüketim, boyutlar, dingil mesafesi, boş ağırlık, bagaj ve koltuk bilgilerini ayrı başlıklarda gösterir. Bir kaynağın açıklamadığı teknik değerler “Belirtilmemiş” olarak bırakılır.

## Kullanılan teknolojiler

- **HTML5** — `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `form` semantik etiketleri
- **CSS3** — harici `css/style.css`, CSS değişkenleri, Grid, Flexbox, 3 media query (980 / 760 / 480 px)
- **JavaScript (saf)** — fonksiyonlar, `VEHICLES` dizisi, araç nesneleri, döngü ve koşullar, DOM, `click` / `input` / `change` / `submit` olayları
- **localStorage** — favoriler ve tema
- **VS Code, Git, GitHub, GitHub Pages**
- Yazı tipi: Google Fonts (DM Sans, Manrope)

## Klasör yapısı

```text
elektrikli-arac-platformu/
├── index.html
├── katalog.html
├── arac-detay.html
├── test-surusu.html
├── hakkinda.html
├── css/
│   └── style.css
├── js/
│   ├── vehicles.js     # araç veri dizisi
│   ├── app.js          # ortak: tema, menü, favoriler, kart bileşeni, toast
│   ├── home.js         # ana sayfa
│   ├── catalog.js      # arama, filtre, sıralama, hesaplayıcı
│   ├── detail.js       # araç inceleme sayfası
│   ├── test-drive.js   # form doğrulama
│   └── about.js        # site haritası, SSS akordeonu
├── images/             # yedek araç illüstrasyonları (SVG), favicon
├── screenshots/        # README ekran görüntüleri
├── README.md
└── SUNUM_VE_KOD_REHBERI.md
```

## Yerel çalıştırma

1. Klasörü VS Code ile aç.
2. `index.html` dosyasını **Live Server** ile başlat.
3. Tüm sayfaları gez; F12 → Console'da kırmızı hata olmamalıdır.
4. F12 → cihaz simgesiyle telefon görünümünü kontrol et.
5. Fotoğraflar internetten yüklendiği için bağlantı gerekir; yüklenemezse yedek illüstrasyon görünür.

## Hesaplama mantığı

```text
Gerekli enerji (kWh)      = (Tüketim (kWh/100 km) / 100) × Mesafe (km)
Toplam maliyet (TL)       = Gerekli enerji (kWh) × Elektrik fiyatı (TL/kWh)
Kilometre maliyeti (TL/km) = Toplam maliyet / Mesafe
```

Örnek: 16,5 kWh/100 km, 4,50 TL/kWh, 100 km → 74,25 TL. Şarj kayıpları ve istasyon ücretleri dahil değildir.

## Vaka çalışması: ne yapmak istedim, hangi zorlukla karşılaştım, nasıl çözdüm?

- **Ne yapmak istedim?** Elektrikli araçları teknik verileriyle tek yerde karşılaştırılabilir hâle getirmek.
- **Zorluk 1 — Görseller:** Fotoğraflar farklı sitelerden yüklendiği için bazılarının açılmama ihtimali vardı. **Çözüm:** Her araç için yerel bir SVG illüstrasyonu (yapay zekâ desteğiyle) hazırlayıp yedek olarak `images/` klasörüne koydum; fotoğraf yüklenemezse `error` olayıyla bu yedek gösteriliyor.
- **Zorluk 2 — Tekrarlanan kod:** Her sayfada araç kartı aynı HTML'yi gerektiriyordu. **Çözüm:** Kartı tek bir `renderVehicleCard()` fonksiyonuna taşıyıp `VEHICLES` dizisinden ürettim.
- **Zorluk 3 — Kullanıcı girdisi güvenliği:** Veriler HTML'e basılırken özel karakterler sorun çıkarabiliyordu. **Çözüm:** `escapeHTML()` fonksiyonu eklendi.
- **Geliştirme önerisi:** Gerçek bir API'den fiyat/menzil verisi çekmek ve iki aracı yan yana karşılaştırma ekranı eklemek.

## Rubrik eşleştirmesi

| Rubrik beklentisi | Projedeki karşılığı |
|---|---|
| En az 3 sayfa, ortak menü ve alt bilgi | 5 HTML sayfası; her sayfada aynı `header`/`nav`/`footer` |
| Semantik HTML5 | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer` |
| Harici CSS, Flexbox/Grid, responsive | `css/style.css`; Grid + Flexbox; 3 media query |
| JS: fonksiyon, dizi, nesne | `VEHICLES` dizisi, araç nesneleri, 20'den fazla fonksiyon |
| Olayla içerik değişimi | Arama (`input`), filtre (`change`), favori (`click`), form (`submit`), akordeon (`click`) |
| Form + doğrulama | `test-surusu.html` (8 alan, boş/hatalı girişte alan altında mesaj) ve maliyet hesaplayıcı |
| GitHub, Pages, README | Bu depo + canlı bağlantı + ekran görüntüleri |
| İsteğe bağlı | `localStorage` (favori, tema), karanlık mod, arama, sıralama, yükleniyor göstergesi, erişilebilirlik (skip link, alt metin, `aria-*`), vaka çalışması |

## GitHub'a yükleme ve yayınlama

```bash
git init
git add .
git commit -m "Voltora: ilk sürüm"
git branch -M main
git remote add origin https://github.com/KULLANICIADI/elektrikli-arac-platformu.git
git push -u origin main
```

Ardından depoda **Settings → Pages → Deploy from a branch → main / (root) → Save**. Değişiklik yaptıkça `git add .` → `git commit -m "açıklama"` → `git push`.

## Kaynak ve yapay zekâ beyanı

- **Teknik veriler:** Her araç nesnesinin `sources` alanındaki bağlantılar (üretici teknik föyleri, EV Database, ADAC vb.). Araç inceleme sayfasında "Kaynakça" olarak gösterilir.
- **Görseller:** Araç fotoğrafları üretici/haber sitelerinden alınmıştır; kaynakları `js/vehicles.js` içindeki `imageCredit` ve `imagePage` alanlarında tutulur ve araç inceleme sayfasında "Kaynakça" olarak gösterilir. Fotoğraf yüklenemezse `images/` klasöründeki yapay zekâ desteğiyle hazırlanmış yedek SVG illüstrasyonu gösterilir.
- **Yazı tipleri:** Google Fonts — DM Sans, Manrope.
- **Yapay zekâ desteği:** Başlangıç kodu ve düzenlemeler için OpenAI ChatGPT ve Anthropic Claude kullanılmıştır. Kod tarafımdan incelenmiş, test edilmiş ve sunumda açıklanacak biçimde düzenlenmiştir.
- Harici API veya sunucu bağlantısı yoktur.
