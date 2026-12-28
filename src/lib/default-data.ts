export const DEFAULT_SITE_SETTINGS = {
  brandName: 'MEŞE AHŞAP TASARIM',
  brandSubtitle: 'CNC KESİM & MİMARİ AHŞAP',
  logoUrl: '',
  hero: {
    badge: 'Sultanbeyli / İstanbul — Üretim Merkezi',
    title: 'Hassas CNC Teknolojisi,',
    highlightWord: 'Zamansız',
    titleSuffix: 'Ahşap Mimarisi.',
    description:
      'Profesyonel ahşap CNC kesim uzmanlığımızı, mimari projelere özel seri ve tekil üretim disipliniyle birleştiriyoruz. Masif meşeden akustik panellere, milimetrik hassasiyetle üretim.',
    heroImageUrl: '/images/hero-showroom.jpg',
    imageBadgeTitle: 'Doğal Meşe Mimari Panel & Merdiven',
    imageBadgeMetric: '±0.1 mm',
    metrics: [
      { value: '±0.1 mm', label: 'Yüksek CNC Kesim Hassasiyeti' },
      { value: '8+ Alan', label: 'Uçtan Uca Uzmanlık Kapsamı' },
      { value: 'B2B & Özel', label: 'Mimar & İç Mimarlara Üretim Desteği' },
      { value: 'İstanbul', label: 'Sultanbeyli Atölye & Üretim Merkezi' },
    ],
  },
  about: {
    title: 'CNC Kesim Disiplininden Mimari Üretime.',
    description:
      'Meşe Ahşap Tasarım, yüksek hassasiyetli CNC router parkuru ve usta el işçiliğini tek çatı altında buluşturur. Mimarlık ofisleri, iç mimarlar ve kurumsal projeler için tekrarlanabilir kalite, şeffaf termin ve malzeme mühendisliği sunarız.',
    pillars: [
      {
        title: 'Mimar & İç Mimarlara B2B Destek',
        text: 'Teknik detay çözümü, malzeme numunesi, prototipleme ve şantiye terminine sadık seri/özel üretim.',
      },
      {
        title: 'Teknoloji & Zanaat Dengesi',
        text: 'Çok eksenli CNC hassasiyetini geleneksel marangozluk bitişleri ve doğal yağ/vernik uygulamalarıyla tamamlıyoruz.',
      },
    ],
  },
  contact: {
    address: 'Battalgazi Mah. Şanlıoğlu Sk. Katipoğlu Camii No: 1/A, Sultanbeyli / İstanbul',
    email: 'mese.tasarim@hotmail.com',
    phone: '+90 553 055 29 58',
    whatsapp: '905530552958',
    workingHours: 'Pazartesi – Cumartesi: 08:30 – 18:30',
    coordinates: '40.9607° N, 29.2707° E',
    mapsUrl: 'https://maps.google.com/?q=40.9607,29.2707',
  },
  seo: {
    metaTitle: 'Meşe Ahşap Tasarım | CNC Kesim & Mimari Ahşap Çözümleri',
    metaDescription:
      'Sultanbeyli / İstanbul merkezli profesyonel ahşap CNC kesim, 3D rölyef, akustik panel, masif merdiven ve mimari ahşap üretim atölyesi.',
  },
};

export const DEFAULT_SERVICES = [
  {
    order: 1,
    code: '01',
    name: '3D CNC Kesim & Rölyef',
    slug: '3d-cnc-kesim',
    shortDescription: 'Yüksek hassasiyetli rölyef, parametrik yüzeyler ve karmaşık 3 boyutlu ahşap formlar.',
    fullDescription:
      'Çok eksenli CNC router parkurumuzla mimari duvar panelleri, parametrik yüzeyler ve üç boyutlu dekoratif elemanları milimetrik tekrarlanabilirlikle işliyoruz.',
    materials: 'Masif Meşe, Kayın, MDF, Huş Plywood, Ceviz',
    tolerance: '±0.1 mm tekrarlanabilir 3D işleme hassasiyeti',
    scope: 'CAM programlama, numune onayı, ham veya zımparalanmış teslimat.',
    isActive: true,
  },
  {
    order: 2,
    code: '02',
    name: 'Fason Nesting Kesim',
    slug: 'fason-nesting-kesim',
    shortDescription: 'Minimum fire ile plaka bazlı seri kesim, delik delme ve kanal açma operasyonları.',
    fullDescription:
      'Mobilya üreticileri ve iç mimarlık ofisleri için optimize edilmiş yerleşim (nesting) ile MDF, suntalam, kontrplak ve kompakt plaka kesimi gerçekleştiriyoruz.',
    materials: 'MDF, Huş Kontrplak, Kavak Kontrplak, Compact Laminat',
    tolerance: '±0.15 mm kesim ve delik eksen doğruluğu',
    scope: 'Plaka optimizasyonu, etiketleme, paketleme ve atölye teslimi.',
    isActive: true,
  },
  {
    order: 3,
    code: '03',
    name: 'Akustik & Mimari Duvar Panelleri',
    slug: 'akustik-duvar-panelleri',
    shortDescription: 'Ofis, lobi, otel ve konutlar için ses yutucu ve estetik ahşap duvar sistemleri.',
    fullDescription:
      'Delikli, derzli veya parametrik formlu akustik panelleri gizli klips ve karkas montaj sistemlerine hazır şekilde üretiyoruz.',
    materials: 'Doğal Meşe Kaplama MDF, Masif Çıta, Akustik Keçe',
    tolerance: '±0.1 mm derz ve modül birleşim hassasiyeti',
    scope: 'Ölçü alma, atölye üretimi, doğal yağ/vernik ve montaja hazır teslim.',
    isActive: true,
  },
  {
    order: 4,
    code: '04',
    name: 'Masif Ahşap Merdiven Basamakları',
    slug: 'masif-ahsap-merdiven',
    shortDescription: 'Betonarme veya çelik konstrüksiyon üzerine özel ölçü masif meşe ve kayın basamaklar.',
    fullDescription:
      'Kurutulmuş 1. sınıf masif panellerden dönel veya düz merdiven basamakları, rıhtlar ve korkuluk elemanları üretiyoruz.',
    materials: 'Masif Meşe, Fırınlanmış Kayın, Amerikan Ceviz, Dişbudak',
    tolerance: '±0.2 mm şablon uyumlu CNC kesim',
    scope: 'Yerinde şablonlama, CNC kesim, pah/kaydırmaz kanal ve mat cila.',
    isActive: true,
  },
  {
    order: 5,
    code: '05',
    name: 'Özel Tasarım Mobilya & Mutfak',
    slug: 'ozel-tasarim-mobilya',
    shortDescription: 'Mimari projelere özel gömme dolap, mutfak kapakları, resepsiyon ve toplantı masaları.',
    fullDescription:
      'Standart ölçülerin dışına çıkan projelerde, iç mimari çizimlere birebir sadık kalarak özel mobilya üretimi yapıyoruz.',
    materials: 'Masif Meşe, Lake MDF, Doğal Kaplama, Huş Plywood',
    tolerance: '±0.1 mm menteşe ve birleşim yeri hassasiyeti',
    scope: 'Üretim çizimi, malzeme tedariği, boya/cila ve kurulum.',
    isActive: true,
  },
  {
    order: 6,
    code: '06',
    name: 'CNC Kapı & Dolap Kapağı İşleme',
    slug: 'cnc-kapi-kapak-isleme',
    shortDescription: 'Modern fugalı, klasik göbekli ve özel desenli iç kapı ile dolap kapağı frezeleme.',
    fullDescription:
      'Ham MDF kapak ve kapı yüzeylerine yüksek devirli bıçaklarla pürüzsüz, boyaya hazır profil ve desen işlemeleri uyguluyoruz.',
    materials: '18mm – 30mm Yüksek Yoğunluklu MDF',
    tolerance: '±0.1 mm profil derinlik ve simetri doğruluğu',
    scope: 'Seri veya tekil kapak işleme, zımpara hazırlığı.',
    isActive: true,
  },
  {
    order: 7,
    code: '07',
    name: 'Seperatör & Tavan Baffle Sistemleri',
    slug: 'seperator-tavan-baffle',
    shortDescription: 'Mekân bölücü CNC kafesler, geometrik seperatörler ve lineer ahşap tavan lamelleri.',
    fullDescription:
      'Kafe, restoran, ofis ve konut projeleri için hafif, rijit ve kolay monte edilebilir bölücü ve asma tavan sistemleri üretiyoruz.',
    materials: 'Huş Kontrplak, Masif Meşe, Kaplamalı MDF',
    tolerance: '±0.15 mm geçme (zıvana) bağlantı hassasiyeti',
    scope: 'Geçme detay çözümü, yüzey bitişi ve numaralandırılmış sevkiyat.',
    isActive: true,
  },
  {
    order: 8,
    code: '08',
    name: 'Prototipleme & Özel Kalıp',
    slug: 'prototipleme-ozel-kalip',
    shortDescription: 'Endüstriyel tasarım ürünleri, fuar standları ve beton/vakum kalıpları için CNC işleme.',
    fullDescription:
      'Seri üretime geçmeden önce ürün doğrulaması için yüksek hassasiyetli ahşap/MDF prototip ve kalıp üretimi sağlıyoruz.',
    materials: 'MDF, Model Blok, Huş Kontrplak, Masif',
    tolerance: '±0.1 mm yüzey form doğruluğu',
    scope: 'Hızlı prototipleme, revizyon desteği ve seri üretime geçiş.',
    isActive: true,
  },
];

export const DEFAULT_MATERIALS = [
  {
    order: 1,
    code: 'MAT-01 / MASİF',
    name: 'Doğal Masif Meşe',
    density: 'Yoğunluk: ~720 kg/m³',
    textureImageUrl: '/images/craft-joinery.jpg',
    cncScore: 94,
    description:
      'Yüksek mukavemeti, belirgin doğal damar yapısı ve zamansız rengiyle üst segment mimari projelerin temel taşıdır. CNC frezelemede temiz kenar verir.',
    recommendedUses: ['Ahşap Merdiven Basamakları', 'Özel Yemek & Toplantı Masaları', 'Mimari Duvar Panelleri'],
    finishes: ['Doğal Mat Yağ', 'İpek Mat Vernik', 'Fırçalanmış Doku'],
    isActive: true,
  },
  {
    order: 2,
    code: 'MAT-02 / KONTRPLAK',
    name: 'Huş Plywood (Baltık)',
    density: 'Yoğunluk: ~680 kg/m³',
    textureImageUrl: '/images/cnc-milling.jpg',
    cncScore: 98,
    description:
      'Katmanlı yapısı sayesinde eğilmeye karşı son derece dirençlidir. Açık katman kenarları modern mimari mobilya ve parametrik CNC kesimlerde estetik bir imza sunar.',
    recommendedUses: ['Parametrik Mobilya', 'Geçmeli Seperatörler', 'Kafe & Ofis Kütüphaneleri'],
    finishes: ['Şeffaf Mat Vernik', 'Renkli Ahşap Yağı', 'Ham Zımparalı'],
    isActive: true,
  },
  {
    order: 3,
    code: 'MAT-03 / PANEL',
    name: 'Yüksek Yoğunluklu MDF',
    density: 'Yoğunluk: ~760 kg/m³',
    textureImageUrl: '/images/bespoke-kitchen.jpg',
    cncScore: 96,
    description:
      'Homojen lif dağılımı sayesinde 3D CNC rölyef, derin fuga ve lake boya uygulamalarında pürüzsüz yüzey kalitesi sağlar.',
    recommendedUses: ['3D Rölyef Duvar Panelleri', 'Lake Mutfak & Dolap Kapakları', 'İç Kapı Desenleri'],
    finishes: ['Mat / Parlak Lake', 'Astarlı Boyaya Hazır', 'Membran / Kaplama'],
    isActive: true,
  },
  {
    order: 4,
    code: 'MAT-04 / MASİF',
    name: 'Amerikan Ceviz',
    density: 'Yoğunluk: ~640 kg/m³',
    textureImageUrl: '/images/hero-showroom.jpg',
    cncScore: 92,
    description:
      'Koyu çikolata tonları ve akıcı hareleriyle yönetici ofisleri, lüks konutlar ve prestijli tasarım mobilyalar için tercih edilir.',
    recommendedUses: ['Yönetici Masaları', 'Prestij Lobi Panelleri', 'Özel Tasarım Mobilya'],
    finishes: ['Doğal Rubio Yağ', 'İpek Mat Akrilik Vernik'],
    isActive: true,
  },
  {
    order: 5,
    code: 'MAT-05 / MASİF',
    name: 'Fırınlanmış Kayın',
    density: 'Yoğunluk: ~700 kg/m³',
    textureImageUrl: '/images/craft-joinery.jpg',
    cncScore: 90,
    description:
      'Sıkı ve homojen dokusuyla yüksek darbe dayanımı sunar. Merdiven, tezgâh ve yoğun kullanılan ticari mekân elemanları için idealdir.',
    recommendedUses: ['Merdiven Basamakları', 'Atölye & Mutfak Tezgâhları', 'Ticari Mekân Mobilyaları'],
    finishes: ['Renklendirilmiş Vernik', 'Doğal Mat Yağ'],
    isActive: true,
  },
];

export const DEFAULT_PROJECTS = [
  {
    order: 1,
    title: 'Parametrik Akustik Duvar Paneli',
    slug: 'parametrik-akustik-duvar-paneli',
    category: 'cnc-panel',
    categoryLabel: '3D CNC & Panel',
    location: 'Ataşehir / İstanbul',
    material: 'Doğal Meşe Kaplama MDF',
    technique: '3D CNC Rölyef & Gizli Klips Montaj',
    architecturalNote:
      'Kurumsal yönetim katı lobisi için akustik performansı artıran, 42 modülden oluşan kesintisiz parametrik duvar uygulaması.',
    coverImageUrl: '/images/cnc-milling.jpg',
    gallery: ['/images/cnc-milling.jpg', '/images/hero-showroom.jpg'],
    isFeatured: true,
    isActive: true,
  },
  {
    order: 2,
    title: 'Masif Meşe Showroom & Merdiven',
    slug: 'masif-mese-showroom-merdiven',
    category: 'merdiven-masif',
    categoryLabel: 'Masif & Merdiven',
    location: 'Kadıköy / İstanbul',
    material: '1. Sınıf Fırınlanmış Masif Meşe',
    technique: 'CNC Şablonlu Basamak & Doğal Mat Yağ',
    architecturalNote:
      'Çelik konstrüksiyon üzerine gizli bağlantılı, 40mm masif meşe basamaklar ve duvar boyunca devam eden ahşap lamel kurgusu.',
    coverImageUrl: '/images/hero-showroom.jpg',
    gallery: ['/images/hero-showroom.jpg'],
    isFeatured: true,
    isActive: true,
  },
  {
    order: 3,
    title: 'Minimalist Mimari Mutfak & Ada',
    slug: 'minimalist-mimari-mutfak',
    category: 'ozel-mobilya',
    categoryLabel: 'Özel Mobilya',
    location: 'Beykoz / İstanbul',
    material: 'Meşe Kaplama & Mat Lake MDF',
    technique: 'CNC Gömme Kulp & Hassas Nesting',
    architecturalNote:
      'Kulpsuz yalın hatlar, CNC işlenmiş dikey çıtalı ada gövdesi ve doğal taş tezgâhla bütünleşen özel konut mutfağı.',
    coverImageUrl: '/images/bespoke-kitchen.jpg',
    gallery: ['/images/bespoke-kitchen.jpg'],
    isFeatured: true,
    isActive: true,
  },
  {
    order: 4,
    title: 'Geçmeli Huş Plywood Kütüphane',
    slug: 'gecmeli-hus-plywood-kutuphane',
    category: 'ozel-mobilya',
    categoryLabel: 'Özel Mobilya',
    location: 'Şişli / İstanbul',
    material: '18mm Baltık Huş Plywood',
    technique: 'Vidasız CNC Zıvana Geçme',
    architecturalNote:
      'Mimarlık ofisi toplantı alanı için vidasız geçme tekniğiyle üretilmiş, modüler ve sökülüp taşınabilir duvar kütüphanesi.',
    coverImageUrl: '/images/craft-joinery.jpg',
    gallery: ['/images/craft-joinery.jpg'],
    isFeatured: false,
    isActive: true,
  },
];

export const DEFAULT_PROCESS_STEPS = [
  {
    stepNumber: 'ADIM 01',
    tag: 'KEŞİF & ANALİZ',
    title: 'Proje & Ölçü Değerlendirme',
    description:
      'Gönderdiğiniz talep, ölçüler ve malzeme tercihleri teknik ekibimizce incelenir; üretim yöntemi ve termin netleştirilir.',
    order: 1,
  },
  {
    stepNumber: 'ADIM 02',
    tag: 'OPTİMİZASYON',
    title: 'Malzeme & Nesting Planı',
    description:
      'Fireyi en aza indiren plaka yerleşimi (nesting) ve takım yolu (CAM) programlaması yapılarak onayınıza sunulur.',
    order: 2,
  },
  {
    stepNumber: 'ADIM 03',
    tag: '±0.1 MM ÜRETİM',
    title: 'CNC İşleme & El İşçiliği',
    description:
      'Yüksek hassasiyetli CNC router parkurumuzda kesim yapılır; zımpara, birleşim kontrolü ve doğal yağ/vernik bitişi tamamlanır.',
    order: 3,
  },
  {
    stepNumber: 'ADIM 04',
    tag: 'KALİTE & SEVK',
    title: 'Kontrol & Güvenli Teslimat',
    description:
      'Her parça ölçü ve yüzey kontrolünden geçirilerek numaralandırılır, koruyucu ambalajla atölye veya şantiyeye teslim edilir.',
    order: 4,
  },
];
