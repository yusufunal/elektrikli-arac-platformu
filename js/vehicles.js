/*
 * Voltora araç veri kaynağı.
 * Her nesne belirli bir model yılı ve donanım/çekiş versiyonunu temsil eder.
 * range alanı karşılaştırma/sıralama için kullanılan WLTP alt değeridir.
 * battery alanı kartta gösterilen üretici/teknik kaynak kapasitesidir.
 */
const VEHICLES = [
  {
    id: 'tesla-model-3', brand: 'Tesla', model: 'Model 3', edition: 'Long Range AWD',
    modelYear: 2025, category: 'Sedan', body: 'Elektrikli sedan', highlight: 'Yüksek verimlilik', order: 1,
    range: 660, rangeDisplay: '660–716 km', rangeStandard: 'WLTP (jant/enerji test aralığı)',
    battery: 82, batteryLabel: '82 kWh nominal / 79 kWh kullanılabilir', batteryType: 'Lityum-iyon (NMC)',
    batteryGross: null, batteryUsable: 79, batteryNote: 'Kaynakta nominal ve kullanılabilir kapasite ayrı listelenir; 82 kWh değeri brüt kapasite olarak etiketlenmemiştir.',
    power: 498, powerKw: 366, torque: 493, motorCount: 2, motorType: 'Ön ve arka aksta çift elektrik motoru', drive: 'Dört tekerlekten çekiş (AWD)',
    acceleration: 4.4, topSpeed: 201, consumption: 14.2, charging: 250, acCharging: 11,
    chargeTime: 'Yaklaşık 28 dk. (%10–80, uygun DC istasyonunda)',
    weight: 1899, dimensions: '4.720 × 1.849 × 1.441 mm', wheelbase: 2875, cargo: '594 L arka bagaj + 88 L ön bagaj', seats: 5,
    image: 'https://www.evspecs.org/gr/images/63cfda0903063/64f4/64f466787ebd3-c.jpg',
    fallbackImage: 'images/tesla-model-3.svg',
    imageAlt: '2025 Tesla Model 3 Long Range AWD, kırmızı gövdeli elektrikli sedanın önden üç çeyrek görünümü',
    imageCredit: 'EVspecs – Tesla Model 3 Long Range AWD', imagePage: 'https://www.evspecs.org/tech-specs/tesla/model-3/long-range',
    summary: 'Çift motorlu dört tekerlekten çekiş sistemi, uzun WLTP menzili ve verimlilik odaklı sedan gövdesi.',
    description: '2025 model yılı Model 3 Long Range AWD; ön ve arka aksta elektrik motorları, dört tekerlekten çekiş ve uzun menzil odaklı batarya paketiyle sunulur. Aerodinamik sedan gövdesi, sade dijital kokpiti ve yazılım tabanlı araç özellikleriyle öne çıkar.',
    technicalNote: 'Tesla Model 3 menzili jant ve test konfigürasyonuna göre değişebilir. 660–716 km aralığı WLTP TEL/TEH değerlerinden alınmıştır; gerçek kullanım menzili değildir.',
    sources: [
      { label: 'EV Database – 2025 Model 3 Long Range AWD teknik verileri', url: 'https://ev-database.org/car/3331/Tesla-Model-3-Long-Range-AWD' },
      { label: 'Tesla Türkiye – güç tüketimi ve WLTP açıklaması', url: 'https://www.tesla.com/tr_tr/support/power-consumption' }
    ]
  },
  {
    id: 'tesla-model-y', brand: 'Tesla', model: 'Model Y', edition: 'Long Range AWD (Juniper)',
    modelYear: 2025, category: 'SUV', body: 'Elektrikli SUV', highlight: 'Geniş yaşam alanı', order: 2,
    range: 533, rangeDisplay: '533–586 km', rangeStandard: 'WLTP (jant/enerji test aralığı)',
    battery: 78.1, batteryLabel: '78,1 kWh nominal / 75 kWh kullanılabilir', batteryType: 'Lityum-iyon (NMC)',
    batteryGross: null, batteryUsable: 75, batteryNote: 'Kaynakta nominal ve kullanılabilir kapasite ayrı verilir; nominal değer brüt kapasite olarak adlandırılmamıştır.',
    power: 514, powerKw: 378, torque: 493, motorCount: 2, motorType: 'Ön ve arka aksta çift elektrik motoru', drive: 'Dört tekerlekten çekiş (AWD)',
    acceleration: 4.8, topSpeed: 201, consumption: 15.8, charging: 250, acCharging: 11,
    chargeTime: 'Yaklaşık 27 dk. (%10–80, uygun DC istasyonunda)',
    weight: 2072, dimensions: '4.790 × 1.982 × 1.624 mm', wheelbase: 2890, cargo: 'Arka bagaj ve ön bagaj; hacim donanıma göre değişir', seats: 5,
    image: 'https://i.auto-bild.de/ir_img/3/9/4/3/6/4/1/Tesla-Model-Y--2025--2867-6048x4024-4e5ad074b699c201.jpg',
    fallbackImage: 'images/tesla-model-y.svg',
    imageAlt: '2025 Tesla Model Y Juniper Long Range elektrikli SUV, gümüş renkli aracın yolda önden üç çeyrek görünümü',
    imageCredit: 'Auto Bild – Tesla Model Y 2025', imagePage: 'https://www.autobild.de/artikel/tesla-model-y-2025-facelift-modell-im-test-28078333.html',
    summary: 'Yüksek oturma pozisyonu, çift motorlu AWD sistemi ve aile kullanımına uygun SUV gövdesi.',
    description: '2025 model yılı Model Y Juniper Long Range AWD, yenilenen dış tasarımı ve çift motorlu dört tekerlekten çekiş sistemiyle sunulur. Geniş bagaj alanı, beş kişilik kabin ve uzun yol kullanımına yönelik menzil değeri bu versiyonun temel özellikleridir.',
    technicalNote: 'Model Y menzili jant ve donanıma göre WLTP 533–586 km aralığında listelenir. Araç verileri 2025 Juniper Long Range AWD versiyonuna aittir.',
    sources: [
      { label: 'EV Database – 2025 Model Y Juniper Long Range AWD teknik verileri', url: 'https://ev-database.org/car/3104/Tesla-Model-Y-Long-Range-AWD' },
      { label: 'Tesla Türkiye – güç tüketimi ve WLTP açıklaması', url: 'https://www.tesla.com/tr_tr/support/power-consumption' }
    ]
  },
  {
    id: 'hyundai-ioniq-5', brand: 'Hyundai', model: 'IONIQ 5', edition: '84 kWh Long Range AWD',
    modelYear: 2025, category: 'SUV', body: 'Elektrikli crossover SUV', highlight: '800V hızlı şarj mimarisi', order: 3,
    range: 495, rangeDisplay: '495–546 km', rangeStandard: 'WLTP (test konfigürasyonuna göre)',
    battery: 84, batteryLabel: '84 kWh (üretici tarafından açıklanan kapasite)', batteryType: 'Lityum-iyon', batteryGross: null, batteryUsable: null,
    batteryNote: 'Üretici teknik tablosunda batarya kapasitesi 84 kWh olarak açıklanır; kullanılabilir kapasite ayrı belirtilmemiştir.',
    power: 325, powerKw: 239, torque: 605, motorCount: 2, motorType: 'Ön ve arka kalıcı mıknatıslı senkron motor (PMSM)',
    drive: 'Dört tekerlekten çekiş (AWD)', acceleration: 5.3, topSpeed: 185, consumption: 17.5,
    charging: 260, acCharging: 10.5, chargeTime: 'Yaklaşık 18 dk. (%10–80, 350 kW sınıfı DC istasyonunda)',
    weight: null, dimensions: '4.655 × 1.890 × 1.605 mm (versiyona göre değişebilir)', wheelbase: 3000,
    cargo: 'Bagaj hacmi donanım/ölçüm standardına göre değişir', seats: 5,
    image: 'https://cdn.motor1.com/images/mgl/mM2rRj/s1/hyundai-ioniq-5-facelift-2024-die-front.jpg',
    fallbackImage: 'images/hyundai-ioniq-5.svg',
    imageAlt: '2025 makyajlı Hyundai IONIQ 5 elektrikli SUV, piksel LED farları görünen gümüş renkli ön görünüm',
    imageCredit: 'Motor1 görsel ağı – Hyundai IONIQ 5 facelift', imagePage: 'https://insideevs.de/features/740942/hyundai-ioniq5-uebersicht-daten-preise/',
    summary: '84 kWh batarya, çift motorlu AWD seçeneği ve 800 volt elektrik mimarisiyle hızlı şarj odaklı SUV.',
    description: '2025 model yılı IONIQ 5 Long Range AWD, ön ve arka aksta konumlanan kalıcı mıknatıslı senkron motorlarıyla 325 PS güç üretir. E-GMP platformu ve 800 volt elektrik mimarisi, uyumlu yüksek güçlü DC istasyonlarında kısa şarj molalarını mümkün kılar.',
    technicalNote: 'Menzil ve tüketim değerleri jant, donanım ve homologasyon pazarına göre değişir. 495–546 km aralığı aynı 84 kWh AWD versiyonu için bildirilen WLTP test konfigürasyonlarını gösterir.',
    sources: [
      { label: 'Hyundai – IONIQ 5 teknik özellikleri ve şarj', url: 'https://dmassets.hyundai.com/is/content/hyundaiautoever/IONIQ_5_Tech_and_Spec_Guidepdf' },
      { label: 'EV Database – IONIQ 5 84 kWh AWD teknik verileri', url: 'https://ev-database.org/car/2237/Hyundai-IONIQ-5-84-kWh-AWD' }
    ]
  },
  {
    id: 'kia-ev6', brand: 'Kia', model: 'EV6', edition: 'Elegance RWD 63 kWh',
    modelYear: 2025, category: 'SUV', body: 'Elektrikli crossover', highlight: '800V şarj altyapısı', order: 4,
    range: 428, rangeDisplay: '428 km', rangeStandard: 'WLTP karma menzil',
    battery: 63, batteryLabel: '63 kWh (Türkiye MY25 teknik föyü)', batteryType: 'Lityum-iyon', batteryGross: null, batteryUsable: null,
    batteryNote: 'Kia Türkiye MY25 teknik föyünde batarya kapasitesi 63 kWh olarak açıklanır; brüt/net ayrımı verilmemiştir.',
    power: 170, powerKw: 125, torque: 350, motorCount: 1, motorType: 'Arka aksta kalıcı mıknatıslı senkron motor (PMSM)',
    drive: 'Arkadan itiş (RWD)', acceleration: 8.7, topSpeed: 186, consumption: 16.4,
    charging: 195, acCharging: 11, chargeTime: 'Yaklaşık 18 dk. (%10–80, 350 kW istasyon koşulunda)',
    weight: 1880, dimensions: '4.695 × 1.880 × 1.550 mm', wheelbase: 2900, cargo: '520 L arka bagaj + 52 L ön bagaj', seats: 5,
    image: 'https://www.electrive.net/media/2024/12/kia-ev6-facelift-2024-06-min-1400x933.jpg',
    fallbackImage: 'images/kia-ev6.svg',
    imageAlt: '2025 makyajlı Kia EV6 elektrikli crossover, gümüş renkli aracın önden üç çeyrek görünümü',
    imageCredit: 'electrive – Kia EV6 facelift', imagePage: 'https://www.electrive.net/2024/12/15/erste-ausfahrt-im-neuen-kia-ev6-langstreckenprofi-mit-mehr-reichweite/',
    summary: 'Arkadan itişli 63 kWh versiyon; 800 volt altyapısı, 428 km WLTP menzili ve geniş crossover kabini.',
    description: '2025 model yılı Kia EV6 Elegance RWD, arka aksta çalışan tek PMSM elektrik motoruyla 170 PS ve 350 Nm üretir. 800 volt şarj mimarisi, uygun DC hızlı şarj altyapısında bataryanın yüzde 10’dan yüzde 80’e kısa sürede doldurulmasını destekler.',
    technicalNote: 'Bu kart MY25 Türkiye teknik föyündeki Elegance RWD 63 kWh versiyonunu gösterir. 84 kWh ve çift motorlu başka EV6 versiyonlarının değerleri bu sayfadaki araçla karıştırılmamalıdır.',
    sources: [
      { label: 'Kia Türkiye – 2025 EV6 teknik föyü', url: 'https://www.kia.com/content/dam/kia2/tr/tr/files/brosur/2025/01-01-25/713115843-kia-ev6-my25-foy-25022025-dijital.pdf' },
      { label: 'Kia Türkiye – EV6 teknik özellikler', url: 'https://www.kia.com/tr/modeller/ev6/teknik-ozellikler.html' }
    ]
  },
  {
    id: 'byd-seal', brand: 'BYD', model: 'SEAL', edition: 'AWD Excellence 82.5 kWh',
    modelYear: 2024, category: 'Sedan', body: 'Elektrikli sedan', highlight: 'Blade batarya', order: 5,
    range: 520, rangeDisplay: '520 km', rangeStandard: 'WLTP karma menzil',
    battery: 82.5, batteryLabel: '82,5 kWh Blade', batteryType: 'BYD Blade LFP', batteryGross: null, batteryUsable: null,
    batteryNote: 'BYD Türkiye 2024 model yılı teknik föyünde 82,5 kWh batarya kapasitesi açıklanır; kullanılabilir kapasite ayrıca belirtilmez.',
    power: 530, powerKw: 390, torque: 670, motorCount: 2, motorType: 'Ön asenkron + arka kalıcı mıknatıslı senkron motor',
    drive: 'Dört tekerlekten çekiş (AWD)', acceleration: 3.8, topSpeed: 180, consumption: 18.2,
    charging: 150, acCharging: 11, chargeTime: '37 dk. (%10–80, uygun DC istasyonunda)',
    weight: 2185, dimensions: '4.800 × 1.875 × 1.460 mm', wheelbase: 2920, cargo: '400 L arka bagaj + 53 L ön bagaj', seats: 5,
    image: 'https://img.autrado.de/2737/76109_1920.jpg',
    fallbackImage: 'images/byd-seal.svg',
    imageAlt: 'BYD SEAL AWD Excellence elektrikli sedan, gri gövdeli aracın önden üç çeyrek görünümü',
    imageCredit: 'Euro Auto Börse – BYD SEAL Excellence AWD', imagePage: 'https://www.euro-auto-boerse.de/eu-auto-byd-seal-x__4866325.php',
    summary: '82,5 kWh Blade LFP batarya, çift motorlu AWD sistemi ve yüksek performanslı sedan karakteri.',
    description: '2024 model yılı BYD SEAL AWD Excellence, ön aksta asenkron ve arka aksta kalıcı mıknatıslı senkron elektrik motorunu birlikte kullanır. Dört tekerlekten çekiş sistemi 530 HP güç ve 670 Nm tork üretir. Blade LFP batarya ve 800 volt sınıfı elektrik sistemi bu versiyonun temel teknik özelliklerindendir.',
    technicalNote: 'Bu model 2024 Türkiye teknik föyündeki AWD Excellence versiyonudur. Daha sonraki model yıllarında batarya ve motor seçenekleri değişebildiği için 2024 verileri farklı SEAL versiyonlarına genellenmemelidir.',
    sources: [
      { label: 'BYD Türkiye – SEAL 2024 model yılı teknik broşürü', url: 'https://www.bydauto.com.tr/storage/pdf/byd-seal-teknik-brosur.pdf' },
      { label: 'BYD Türkiye – güncel SEAL model sayfası', url: 'https://www.bydauto.com.tr/seal' }
    ]
  },
  {
    id: 'renault-megane', brand: 'Renault', model: 'Megane E-Tech', edition: 'Techno EV60 220 hp',
    modelYear: 2026, category: 'Hatchback', body: 'Elektrikli kompakt crossover', highlight: 'Şehir ve günlük kullanım', order: 6,
    range: 467, rangeDisplay: '467 km', rangeStandard: 'WLTP menzil (Renault Türkiye konfigüratörü)',
    battery: 60, batteryLabel: '60 kWh (üretici tarafından açıklanan kapasite)', batteryType: 'Lityum-iyon', batteryGross: null, batteryUsable: null,
    batteryNote: 'Renault Türkiye teknik sayfasında batarya kapasitesi 60 kWh olarak verilir; brüt ve kullanılabilir kapasite ayrımı yayımlanmamıştır.',
    power: 220, powerKw: 160, torque: 300, motorCount: 1, motorType: 'Ön aksta senkron elektrik motoru',
    drive: 'Önden çekiş (FWD)', acceleration: 7.4, topSpeed: 160, consumption: 15.0,
    charging: 130, acCharging: 11, chargeTime: '32 dk. (%15–80, 130 kW DC)',
    weight: 1742, dimensions: '4.200 × 1.770 × 1.501 mm', wheelbase: 2685, cargo: '440 L arka bagaj (azami 1.332 L)', seats: 5,
    image: 'https://3dv1.renault.com/Image?databaseId=a7cc2a21-d3fe-43bf-8643-14d3b8f9b2fa&snapshotId=4f1c2a82-9879-440a-b843-65acdb228f45',
    fallbackImage: 'images/renault-megane.svg',
    imageAlt: '2026 Renault Megane E-Tech Techno EV60 beyaz gövdeli elektrikli crossover, önden üç çeyrek görünüm',
    imageCredit: 'Renault Türkiye – Megane E-Tech konfigüratör görseli', imagePage: 'https://www.renault.com.tr/elektrikli-araclar/megane-e-tech-elektrikli/konfigurator-yeni.html',
    summary: '60 kWh batarya, 220 hp motor ve 467 km WLTP menziliyle kompakt elektrikli model.',
    description: '2026 model yılı Renault Megane E-Tech Techno EV60, 160 kW (220 hp) güç ve 300 Nm tork üreten elektrik motoruna sahiptir. Üreticinin açıkladığı 60 kWh batarya kapasitesi, 130 kW DC hızlı şarj desteği ve kompakt gövdesiyle günlük kullanım ile uzun yol arasında denge kurmayı hedefler.',
    technicalNote: 'Renault Türkiye güncel konfigüratörü bu versiyon için 60 kWh batarya kapasitesi bildirir; sayfada brüt ve kullanılabilir kapasite ayrımı yapılmadığından bu ayrım tahmin edilmemiştir. Menzil ve tüketim pazar/donanım farkıyla değişebilir.',
    sources: [
      { label: 'Renault Türkiye – Megane E-Tech Techno EV60 güncel teknik verileri', url: 'https://www.renault.com.tr/elektrikli-araclar/megane-e-tech-elektrikli/konfigurator-yeni.html' },
      { label: 'Renault Türkiye – Megane E-Tech ürün ve donanım sayfası', url: 'https://www.renault.com.tr/elektrikli-araclar/megane-e-tech-elektrikli.html' }
    ]
  },
  {
    id: 'bmw-i4', brand: 'BMW', model: 'i4', edition: 'eDrive40',
    modelYear: 2025, category: 'Sedan', body: 'Elektrikli Gran Coupé', highlight: 'Premium sürüş', order: 7,
    range: 600, rangeDisplay: '600 km’ye kadar', rangeStandard: 'WLTP (donanım/jant konfigürasyonuna göre)',
    battery: 83.9, batteryLabel: '83,9 kWh brüt / 81,3 kWh kullanılabilir', batteryType: 'Lityum-iyon (NMC)',
    batteryGross: 83.9, batteryUsable: 81.3, batteryNote: 'Brüt ve net batarya kapasiteleri teknik veri tablosunda ayrı belirtilmiştir.',
    power: 340, powerKw: 250, torque: 430, motorCount: 1, motorType: 'Beşinci nesil BMW eDrive elektrik motoru',
    drive: 'Arkadan itiş (RWD)', acceleration: 5.6, topSpeed: 190, consumption: 13.4,
    charging: 205, acCharging: 11, chargeTime: '30 dk. (%10–80, 205 kW DC)',
    weight: 2125, dimensions: '4.783 × 1.852 × 1.448 mm', wheelbase: 2856, cargo: '470 L arka bagaj', seats: 5,
    image: 'https://mediapool.bmwgroup.com/cache/P9/202404/P90546614/P90546614-the-new-bmw-i4-e-drive40-exterior-2248px.jpg',
    fallbackImage: 'images/bmw-i4.svg',
    imageAlt: '2025 BMW i4 eDrive40 gri renkli elektrikli Gran Coupé, kıyı manzarasında önden üç çeyrek görünüm',
    imageCredit: 'BMW Group Press – The new BMW i4 eDrive40', imagePage: 'https://www.press.bmwgroup.com/deutschland/photo/detail/P90546614/Der-neue-BMW-i4-eDrive40-%E2%80%93-Exterieur',
    summary: '340 hp elektrik motoru, 81,3 kWh net batarya ve arkadan itişli Gran Coupé gövdesi.',
    description: '2025 model yılı BMW i4 eDrive40, beşinci nesil BMW eDrive teknolojisine sahip arkadan itişli bir elektrikli Gran Coupé modelidir. 250 kW güç ve 430 Nm tork üretir. 83,9 kWh brüt, 81,3 kWh net bataryası ve 205 kW DC şarj desteği uzun mesafe kullanımını destekler.',
    technicalNote: 'Menzil ve tüketim donanım, jant ve pazar onayına göre değişir. 600 km değeri uygun WLTP konfigürasyonundaki üst sınırdır.',
    sources: [
      { label: 'ADAC – BMW i4 eDrive40 teknik verileri (07/2024–06/2025)', url: 'https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/bmw/i4/i04-facelift/335676/' },
      { label: 'BMW – i4 eDrive40 teknik veri PDF’i', url: 'https://www.invelt.com/UserFiles/File/1720533916Technical-data-BMW-i4-valid-from-production-July-2024.PDF' },
      { label: 'BMW Group Press – i4 eDrive40 görseli', url: 'https://www.press.bmwgroup.com/deutschland/photo/detail/P90546614/Der-neue-BMW-i4-eDrive40-%E2%80%93-Exterieur' }
    ]
  },
  {
    id: 'volvo-ex30', brand: 'Volvo', model: 'EX30', edition: 'Single Motor Extended Range',
    modelYear: '2025.5', category: 'SUV', body: 'Elektrikli kompakt SUV', highlight: 'Kompakt premium SUV', order: 8,
    range: 476, rangeDisplay: '476 km’ye kadar', rangeStandard: 'WLTP menzil',
    battery: 69, batteryLabel: '69 kWh nominal / 65 kWh kullanılabilir', batteryType: 'Lityum-iyon (NMC)',
    batteryGross: null, batteryUsable: 65, batteryNote: 'Volvo MY25.5 teknik tablosunda nominal ve kullanılabilir batarya kapasitesi ayrı verilir.',
    power: 272, powerKw: 200, torque: 343, motorCount: 1, motorType: 'Arka aksta kalıcı mıknatıslı senkron motor',
    drive: 'Arkadan itiş (RWD)', acceleration: 5.3, topSpeed: 180, consumption: 17.0,
    charging: 153, acCharging: 22, acChargingNote: '22 kW azami AC şarj kapasitesi; yerel donanım/opsiyona göre değişebilir.', chargeTime: '28 dk. (%10–80, 153 kW DC)',
    weight: 1775, dimensions: '4.233 × 1.837 × 1.550 mm', wheelbase: 2650, cargo: '318 L arka bagaj', seats: 5,
    image: 'https://pdbimg.choice.com.au/volvo-ex30-single-motor-extended-range-ultra_1_large.jpg',
    fallbackImage: 'images/volvo-ex30.svg',
    imageAlt: '2025 Volvo EX30 Extended Range açık mavi gövdeli kompakt elektrikli SUV, önden üç çeyrek görünüm',
    imageCredit: 'CHOICE – Volvo EX30 Single Motor Extended Range', imagePage: 'https://www.choice.com.au/products/transport/cars/eco-friendly/volvo-ex30-single-motor-extended-range-ultra',
    summary: '65 kWh kullanılabilir batarya, 272 hp arkadan itişli motor ve 476 km’ye kadar WLTP menzili.',
    description: '2025.5 model yılı Volvo EX30 Single Motor Extended Range, arka aksta konumlanan 200 kW elektrik motoruyla 272 hp ve 343 Nm üretir. 69 kWh nominal, 65 kWh kullanılabilir bataryası ve kompakt SUV boyutlarıyla şehir içi kullanım ile uzun menzili bir araya getirir.',
    technicalNote: 'Bu veriler Volvo’nun 2025.5 model yılı teknik tablosundaki Single Motor Extended Range sürümüne aittir. Hızlanma, şarj süresi ve menzil ölçümleri test şartlarına göre değişebilir.',
    sources: [
      { label: 'Volvo Cars – EX30 Model Year 2025.5 teknik PDF’i', url: 'https://www.volvocars.com/images/cs/v3/assets/blt84e01a6904dbd2e8/bltdc4437137eec679e/681332dd924f57737f7a3d4b/EX30_Model_Year_25.5.pdf' },
      { label: 'Volvo Cars Media – EX30 2025 görselleri', url: 'https://www.volvocars.com/tr/media/models/ex30/2025/images/' }
    ]
  }
];

function getVehicleById(id) {
  return VEHICLES.find((vehicle) => vehicle.id === id) || null;
}
