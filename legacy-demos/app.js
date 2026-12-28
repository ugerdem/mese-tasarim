const SERVICES = [
  {
    id: 'cnc-membran',
    track: 'b2b',
    badge: 'B2B · Fason CNC',
    code: 'CNC-01',
    title: 'CNC Membran Kapak & 3D Kesim',
    short: 'Özel desenli membran kapaklar, 3D rölyef duvar panelleri ve yüksek hassasiyetli frezeleme.',
    materials: 'Ham MDF (18mm – 30mm), Masif Panel',
    tolerance: '±0.10 mm',
    leadTime: '2 – 4 İş Günü',
    formats: 'DXF, DWG, PDF, Ölçü Listesi'
  },
  {
    id: 'plaka-kesim',
    track: 'b2b',
    badge: 'B2B · Fason CNC',
    code: 'CNC-02',
    title: 'MDF, Suntalam & Plywood Ebatlama',
    short: 'Bilgisayarlı kesim optimizasyonu ile minimum fireli, sıfır çapaklı seri plaka ebatlama.',
    materials: 'MDF Lam, Suntalam, Huş/Kavak Plywood',
    tolerance: '±0.15 mm',
    leadTime: '1 – 2 İş Günü',
    formats: 'Excel Kesim Listesi, DXF'
  },
  {
    id: 'kenar-bantlama',
    track: 'b2b',
    badge: 'B2B · Fason CNC',
    code: 'CNC-03',
    title: 'Eğrikenar & Çift Renk PVC Bantlama',
    short: 'Düz, kavisli ve dairesel parçalarda iz bırakmayan, suya dayanıklı PVC kenar bantlama.',
    materials: '0.40 mm – 2.00 mm PVC / ABS Bant',
    tolerance: 'Sıfır Tutkal İzi',
    leadTime: '1 – 2 İş Günü',
    formats: 'Kesimle Eş Zamanlı'
  },
  {
    id: 'delik-acma',
    track: 'b2b',
    badge: 'B2B · Fason CNC',
    code: 'CNC-04',
    title: 'Minifix, Menteşe & Kilit Delik Açma',
    short: 'Montaj süresini yarıya indiren, standart bağlantı elemanlarına birebir uyumlu çoklu delme.',
    materials: 'Tüm Mobilya Gövde & Kapakları',
    tolerance: '±0.10 mm',
    leadTime: '1 – 2 İş Günü',
    formats: 'Standart veya Özel Şablon'
  },
  {
    id: 'mutfak-dolabi',
    track: 'b2c',
    badge: 'B2C · Özel Mobilya',
    code: 'MOB-05',
    title: 'Özel Ölçü Mutfak & Gardırop',
    short: 'Mekanınıza birebir uyum sağlayan, modern kulpsuz veya CNC işlemeli kapaklı mutfak ve dolaplar.',
    materials: 'Lake, Membran, Doğal Meşe Kaplama',
    tolerance: 'Yerinde Lazer Ölçü',
    leadTime: '10 – 15 İş Günü',
    formats: 'Ücretsiz Keşif & 3D Onay'
  },
  {
    id: 'merdiven-panel',
    track: 'b2c',
    badge: 'B2C · Özel Mobilya',
    code: 'MOB-06',
    title: 'Ahşap Merdiven, Dressuar & Panel',
    short: 'Masif ahşap merdiven basamakları, akustik çıtalı duvar panelleri ve özel tasarım dressuarlar.',
    materials: 'Masif Meşe, Ceviz, Akustik Keçe + MDF',
    tolerance: 'Mimari Uygulama',
    leadTime: '7 – 12 İş Günü',
    formats: 'Mimari Proje / Yerinde Keşif'
  }
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Proje & Dosya Analizi',
    short: 'DXF/DWG çiziminizi veya ölçü listenizi aynı gün inceliyoruz.',
    desc: 'Fason CNC işlerinde CAD dosyalarınızı (DXF/DWG) veya kesim listenizi kontrol ederek fire oranını optimize ediyoruz. Özel mobilya projelerinde Sultanbeyli ve İstanbul genelinde yerinde lazer ölçü alıyoruz.',
    img: 'assets/hero-showroom.jpg',
    tags: ['Aynı Gün Geri Dönüş', 'DXF / DWG / PDF', 'Ücretsiz Fire Analizi']
  },
  {
    num: '02',
    title: 'CNC İşleme & Ebatlama',
    short: 'Modern CNC ve yatar parkurumuzda ±0.10 mm hassasiyetle kesim.',
    desc: 'Onaylanan projeler barkodlanarak üretim hattına alınır. 3D CNC frezeleme, membran kapak desenleme ve optimizasyonlu plaka kesimi sıfır çapak hedefiyle gerçekleştirilir.',
    img: 'assets/cnc-milling.jpg',
    tags: ['±0.10 mm Tolerans', 'Barkodlu Takip', 'Seri & Butik Üretim']
  },
  {
    num: '03',
    title: 'Bantlama, Delme & Kalite Kontrol',
    short: 'Eğrikenar PVC, minifix/menteşe delikleri ve yüzey denetimi.',
    desc: 'Kesilen her parça kenar bantlama ve çoklu delme istasyonundan geçer. Paketleme öncesi tüm ölçüler, kenar birleşimleri ve yüzey kalitesi ISO 9001 kontrol listesinden geçirilir.',
    img: 'assets/craft-joinery.jpg',
    tags: ['ISO 9001 Kontrol', 'Sıfır Tutkal İzi', 'Montaja Hazır Delik']
  },
  {
    num: '04',
    title: 'Paketleme & Zamanında Teslimat',
    short: 'Hasarsız sevk için koruyucu paketleme ve planlı teslim.',
    desc: 'Üretimi tamamlanan fason parçalar numaralandırılarak teslimata hazırlanır. Özel mobilya projelerinde uzman ekibimizle temiz ve hızlı yerinde montaj sağlanır.',
    img: 'assets/bespoke-kitchen.jpg',
    tags: ['Söz Verilen Termin', 'Koruyucu Paketleme', 'İstanbul İçi Teslim']
  }
];

function renderServices(filter = 'all') {
  const grid = document.getElementById('catalog-grid');
  const list = filter === 'all' ? SERVICES : SERVICES.filter(s => s.track === filter);
  grid.innerHTML = list.map(s => `
    <article class="service-card">
      <div>
        <div class="service-meta">
          <span class="service-badge ${s.track}">${s.badge}</span>
          <span class="mono" style="color:var(--muted)">${s.code}</span>
        </div>
        <h3>${s.title}</h3>
        <p>${s.short}</p>
      </div>
      <div class="service-footer">
        <span class="mono" style="color:var(--muted)">${s.leadTime}</span>
        <button class="link-action" onclick="openServiceModal('${s.id}')">Teknik Detay →</button>
      </div>
    </article>
  `).join('');
}

function setFilter(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderServices(filter);
}

function openServiceModal(id) {
  const s = SERVICES.find(item => item.id === id);
  if (!s) return;
  document.getElementById('modal-code').textContent = `${s.code} · ${s.badge}`;
  document.getElementById('modal-title').textContent = s.title;
  document.getElementById('modal-desc').textContent = s.short;
  document.getElementById('modal-specs').innerHTML = `
    <div class="modal-spec"><span>Malzeme</span><strong>${s.materials}</strong></div>
    <div class="modal-spec"><span>Hassasiyet</span><strong>${s.tolerance}</strong></div>
    <div class="modal-spec"><span>Ortalama Termin</span><strong>${s.leadTime}</strong></div>
    <div class="modal-spec"><span>Kabul Edilen Veri</span><strong>${s.formats}</strong></div>
  `;
  const quoteBtn = document.getElementById('modal-quote-btn');
  quoteBtn.onclick = () => {
    closeModal();
    document.getElementById('q-track').value = s.track === 'b2b' ? 'B2B Fason CNC / Plaka' : 'B2C Özel Ölçü Mobilya';
    document.getElementById('q-service').value = s.title;
    updateSummary();
    document.getElementById('teklif').scrollIntoView({ behavior: 'smooth' });
  };
  document.getElementById('service-modal').classList.add('open');
}

function closeModal() {
  document.getElementById('service-modal').classList.remove('open');
}

function renderProcess(activeIndex = 0) {
  const stepsEl = document.getElementById('process-steps');
  stepsEl.innerHTML = PROCESS_STEPS.map((st, idx) => `
    <button class="process-step ${idx === activeIndex ? 'active' : ''}" onclick="renderProcess(${idx})">
      <span class="step-num mono">${st.num}</span>
      <div>
        <h3>${st.title}</h3>
        <p>${st.short}</p>
      </div>
    </button>
  `).join('');

  const cur = PROCESS_STEPS[activeIndex];
  document.getElementById('process-detail').innerHTML = `
    <div>
      <div class="process-detail-img">
        <img src="${cur.img}" alt="${cur.title}" />
      </div>
      <div style="margin-top:1.75rem;">
        <span class="mono" style="color:#E8A88F; font-size:0.78rem;">AŞAMA ${cur.num} / 04</span>
        <h3 style="font-size:1.8rem; color:#fff; margin:0.35rem 0 0.75rem;">${cur.title}</h3>
        <p style="color:#C7D0CC; font-size:0.95rem;">${cur.desc}</p>
        <div class="process-tags">
          ${cur.tags.map(t => `<span class="process-tag mono">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function updateSummary() {
  const track = document.getElementById('q-track').value;
  const service = document.getElementById('q-service').value;
  const material = document.getElementById('q-material').value;
  const qty = document.getElementById('q-qty').value || 'Belirtilmedi';
  const extras = Array.from(document.querySelectorAll('input[name="extra"]:checked')).map(c => c.value);

  document.getElementById('sum-track').textContent = track;
  document.getElementById('sum-service').textContent = service;
  document.getElementById('sum-material').textContent = material;
  document.getElementById('sum-qty').textContent = qty;
  document.getElementById('sum-extras').textContent = extras.length ? extras.join(', ') : 'Standart';
  document.getElementById('sum-lead').textContent = track.includes('B2B') ? '1 – 4 İş Günü' : '7 – 15 İş Günü';
}

function handleQuoteSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('q-name').value.trim();
  const phone = document.getElementById('q-phone').value.trim();
  const track = document.getElementById('q-track').value;
  const service = document.getElementById('q-service').value;
  const material = document.getElementById('q-material').value;
  const qty = document.getElementById('q-qty').value.trim() || 'Belirtilmedi';
  const notes = document.getElementById('q-notes').value.trim();
  const extras = Array.from(document.querySelectorAll('input[name="extra"]:checked')).map(c => c.value);

  const refCode = 'MT-' + Math.floor(1000 + Math.random() * 9000);
  const msg = [
    `Merhaba Meşe Tasarım, web sitenizden teklif talebi oluşturuyorum (${refCode}):`,
    `• Müşteri: ${name} (${phone})`,
    `• Kulvar: ${track}`,
    `• Hizmet: ${service}`,
    `• Malzeme: ${material}`,
    `• Miktar / Ölçü: ${qty}`,
    extras.length ? `• Ek İşlemler: ${extras.join(', ')}` : null,
    notes ? `• Not: ${notes}` : null
  ].filter(Boolean).join('\n');

  const waUrl = `https://wa.me/905530552958?text=${encodeURIComponent(msg)}`;
  const box = document.getElementById('confirm-box');
  box.innerHTML = `
    <strong>Talebiniz Hazırlandı (${refCode})</strong><br/>
    Özet bilgileriniz WhatsApp mesajı olarak oluşturuldu. Aşağıdaki butona tıklayarak çizim veya fotoğrafınızla birlikte doğrudan atölyemize iletebilirsiniz.<br/><br/>
    <a class="btn btn-dark" href="${waUrl}" target="_blank">WhatsApp ile Atölyeye Gönder →</a>
  `;
  box.classList.add('show');
}

document.addEventListener('DOMContentLoaded', () => {
  renderServices('all');
  renderProcess(0);
  updateSummary();
  document.getElementById('quote-form').addEventListener('input', updateSummary);
  document.getElementById('quote-form').addEventListener('change', updateSummary);
  document.getElementById('quote-form').addEventListener('submit', handleQuoteSubmit);
});
