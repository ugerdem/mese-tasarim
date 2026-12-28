'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  X,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Menu,
  Sliders,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import type { HomeData } from '@/lib/data';

interface Props {
  data: HomeData;
}

export default function HomeClient({ data }: Props) {
  const { settings, services, materials, projects, processSteps } = data;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null);
  const [activeMaterialIdx, setActiveMaterialIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  // Sipariş / Teklif formu state
  const [formState, setFormState] = useState({
    fullName: '',
    contactInfo: '',
    serviceName: services[0]?.name || '',
    materialName: materials[0]?.name || '',
    projectScale: 'Mimarlık / İç Mimarlık Ofisi',
    details: '',
    website: '', // Honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ ok: boolean; message: string } | null>(null);

  const activeMaterial = materials[activeMaterialIdx] || materials[0];

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    projects.forEach((p) => map.set(p.category, p.categoryLabel));
    return [{ key: 'all', label: 'Tümü' }, ...Array.from(map.entries()).map(([key, label]) => ({ key, label }))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);

    try {
      const selectedSrv = services.find((s) => s.name === formState.serviceName);
      const selectedMat = materials.find((m) => m.name === formState.materialName);

      const res = await fetch('/api/public/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formState,
          serviceId: selectedSrv?._id,
          materialId: selectedMat?._id,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setSubmitResult({ ok: true, message: json.message });
        setFormState((prev) => ({ ...prev, fullName: '', contactInfo: '', details: '' }));
      } else {
        setSubmitResult({ ok: false, message: json.message || 'Bir hata oluştu.' });
      }
    } catch {
      setSubmitResult({ ok: false, message: 'Bağlantı hatası. Lütfen tekrar deneyin.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-alabaster text-charcoal">
      {/* 1. HEADER */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-alabaster/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-charcoal bg-charcoal font-serif text-xl italic text-alabaster">
              M
            </div>
            <div>
              <div className="text-sm font-semibold tracking-[0.14em] text-charcoal">
                {settings.brandName}
              </div>
              <div className="font-mono text-[10px] tracking-[0.16em] text-warmGray">
                {settings.brandSubtitle}
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium tracking-[0.12em] uppercase text-warmGray md:flex">
            <a href="#hakkimizda" className="transition hover:text-charcoal">Hakkımızda</a>
            <a href="#hizmetler" className="transition hover:text-charcoal">Hizmetler</a>
            <a href="#malzemeler" className="transition hover:text-charcoal">Malzemeler</a>
            <a href="#projeler" className="transition hover:text-charcoal">Projeler</a>
            <a href="#surec" className="transition hover:text-charcoal">Süreç</a>
            <Link
              href="/ebatlama"
              className="inline-flex items-center gap-1.5 border border-charcoal bg-charcoal px-4 py-2.5 text-alabaster transition hover:bg-oakDark hover:border-oakDark"
            >
              Ebatlama Siparişi <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="border border-hairline p-2 text-charcoal md:hidden"
            aria-label="Menü"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-hairline bg-alabaster px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a href="#hakkimizda" onClick={() => setMobileMenuOpen(false)}>Hakkımızda</a>
              <a href="#hizmetler" onClick={() => setMobileMenuOpen(false)}>Hizmetlerimiz</a>
              <a href="#malzemeler" onClick={() => setMobileMenuOpen(false)}>Malzeme Kütüphanesi</a>
              <a href="#projeler" onClick={() => setMobileMenuOpen(false)}>Seçkin Projeler</a>
              <a href="#surec" onClick={() => setMobileMenuOpen(false)}>Üretim Süreci</a>
              <a
                href="#siparis"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 bg-charcoal px-4 py-2.5 text-center text-alabaster"
              >
                Teklif &amp; Sipariş Formu
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO */}
      <section className="border-b border-hairline">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between border-b border-hairline px-6 py-16 lg:col-span-7 lg:border-r lg:border-b-0 lg:py-24 lg:pr-12">
            <div>
              <div className="mb-8 inline-flex items-center gap-2 border border-hairline bg-stoneBg px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase text-warmGray">
                <span className="h-1.5 w-1.5 rounded-full bg-oak" />
                {settings.hero.badge}
              </div>

              <h1 className="text-4xl font-light leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
                {settings.hero.title}{' '}
                <span className="font-serif italic font-normal text-oak">
                  {settings.hero.highlightWord}
                </span>{' '}
                {settings.hero.titleSuffix}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-warmGray">
                {settings.hero.description}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/ebatlama"
                  className="inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-alabaster transition hover:bg-oakDark"
                >
                  Ebatlama Sipariş Formu <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/ebatlama/sorgula"
                  className="inline-flex items-center gap-2 border border-hairline bg-alabaster px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-charcoal transition hover:border-charcoal"
                >
                  Sipariş Sorgula
                </Link>
              </div>
            </div>
          </div>

          <div className="relative min-h-[380px] bg-stoneBg lg:col-span-5">
            <img
              src={settings.hero.heroImageUrl || '/images/hero-showroom.jpg'}
              alt={settings.hero.imageBadgeTitle}
              className="h-full w-full object-cover"
            />
            <div className="absolute right-6 bottom-6 left-6 flex items-center justify-between border border-hairline/80 bg-alabaster/95 px-5 py-4 backdrop-blur-sm">
              <div>
                <div className="font-mono text-[10px] tracking-widest uppercase text-warmGray">
                  ATÖLYE VİTRİN
                </div>
                <div className="mt-0.5 text-sm font-medium text-charcoal">
                  {settings.hero.imageBadgeTitle}
                </div>
              </div>
              <div className="border-l border-hairline pl-4 font-mono text-sm font-semibold text-oak">
                {settings.hero.imageBadgeMetric}
              </div>
            </div>
          </div>
        </div>

        {/* 4'lü Teknik Güven Metrikleri */}
        <div className="border-t border-hairline bg-alabaster">
          <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
            {settings.hero.metrics.map((m, idx) => (
              <div
                key={idx}
                className="border-b border-r border-hairline px-6 py-6 last:border-r-0 lg:border-b-0"
              >
                <div className="font-mono text-xl font-semibold text-charcoal">{m.value}</div>
                <div className="mt-1 text-xs text-warmGray">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HAKKIMIZDA */}
      <section id="hakkimizda" className="border-b border-hairline bg-stoneBg">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-oak">
              KURUMSAL YAKLAŞIM
            </div>
            <h2 className="mt-4 text-3xl font-light leading-tight text-charcoal sm:text-4xl">
              {settings.about.title}
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-warmGray">{settings.about.description}</p>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {settings.about.pillars.map((p, idx) => (
                <div key={idx} className="border border-hairline bg-alabaster p-6">
                  <div className="font-mono text-[11px] text-oak">0{idx + 1}</div>
                  <h3 className="mt-2 text-base font-semibold text-charcoal">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-warmGray">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 01 / HİZMETLERİMİZ */}
      <section id="hizmetler" className="border-b border-hairline bg-alabaster">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs tracking-[0.18em] uppercase text-oak">
                01 / HİZMETLERİMİZ
              </div>
              <h2 className="mt-3 text-3xl font-light text-charcoal sm:text-4xl">
                Uçtan Uca <span className="font-serif italic text-oak">CNC &amp; Mimari</span> Üretim
              </h2>
            </div>
            <p className="max-w-md text-sm text-warmGray">
              Teknik detayları, malzeme uyumluluğunu ve işleme hassasiyetini görmek için hizmet kartlarına tıklayın.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 border-t border-l border-hairline sm:grid-cols-2 lg:grid-cols-4">
            {services.map((srv) => (
              <button
                key={srv._id}
                type="button"
                onClick={() => setSelectedService(srv)}
                className="group flex flex-col justify-between border-r border-b border-hairline bg-alabaster p-7 text-left transition hover:bg-stoneBg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-oak">{srv.code}</span>
                    <ArrowUpRight className="h-4 w-4 text-warmGray transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-oak" />
                  </div>
                  <h3 className="mt-5 text-lg font-medium text-charcoal">{srv.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-warmGray">
                    {srv.shortDescription}
                  </p>
                </div>
                <div className="mt-6 border-t border-hairline pt-4 font-mono text-[11px] text-warmGray">
                  {srv.tolerance}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 02 / MALZEME KÜTÜPHANESİ */}
      <section id="malzemeler" className="border-b border-hairline bg-stoneBg">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="border-b border-hairline pb-8">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-oak">
              02 / MALZEME KÜTÜPHANESİ
            </div>
            <h2 className="mt-3 text-3xl font-light text-charcoal sm:text-4xl">
              Seçili <span className="font-serif italic text-oak">Ahşap &amp; Panel</span> Stokları
            </h2>
          </div>

          {activeMaterial && (
            <div className="mt-10 grid grid-cols-1 border border-hairline bg-alabaster lg:grid-cols-12">
              {/* Sol Liste */}
              <div className="border-b border-hairline lg:col-span-4 lg:border-r lg:border-b-0">
                {materials.map((mat, idx) => {
                  const isActive = idx === activeMaterialIdx;
                  return (
                    <button
                      key={mat._id}
                      type="button"
                      onClick={() => setActiveMaterialIdx(idx)}
                      className={`flex w-full items-center justify-between border-b border-hairline px-6 py-5 text-left transition last:border-b-0 ${
                        isActive
                          ? 'bg-charcoal text-alabaster'
                          : 'bg-alabaster text-charcoal hover:bg-stoneBg'
                      }`}
                    >
                      <div>
                        <div
                          className={`font-mono text-[10px] tracking-widest ${
                            isActive ? 'text-oak' : 'text-warmGray'
                          }`}
                        >
                          {mat.code}
                        </div>
                        <div className="mt-1 text-sm font-medium">{mat.name}</div>
                      </div>
                      <span className="font-mono text-xs opacity-80">{mat.cncScore}/100</span>
                    </button>
                  );
                })}
              </div>

              {/* Sağ Detay */}
              <div className="grid grid-cols-1 lg:col-span-8 lg:grid-cols-12">
                <div className="min-h-[260px] border-b border-hairline bg-stoneBg lg:col-span-5 lg:border-r lg:border-b-0">
                  <img
                    src={activeMaterial.textureImageUrl || '/images/craft-joinery.jpg'}
                    alt={activeMaterial.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-oak">{activeMaterial.code}</span>
                      <span className="font-mono text-xs text-warmGray">
                        {activeMaterial.density}
                      </span>
                    </div>
                    <h3 className="mt-3 text-2xl font-medium text-charcoal">
                      {activeMaterial.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-warmGray">
                      {activeMaterial.description}
                    </p>

                    {/* CNC İşlenebilirlik Barı */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-warmGray">CNC İŞLENEBİLİRLİK PUANI</span>
                        <span className="font-semibold text-charcoal">
                          {activeMaterial.cncScore} / 100
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full bg-hairline">
                        <div
                          className="h-full bg-oak transition-all duration-300"
                          style={{ width: `${activeMaterial.cncScore}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-2">
                    <div>
                      <div className="font-mono text-[10px] tracking-widest uppercase text-warmGray">
                        KULLANIM ALANLARI
                      </div>
                      <ul className="mt-2 space-y-1 text-xs text-charcoal">
                        {activeMaterial.recommendedUses.map((u, i) => (
                          <li key={i}>• {u}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-widest uppercase text-warmGray">
                        YÜZEY BİTİŞLERİ
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {activeMaterial.finishes.map((f, i) => (
                          <span
                            key={i}
                            className="border border-hairline bg-stoneBg px-2.5 py-1 text-[11px] text-charcoal"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. 03 / SEÇKİN PROJELER */}
      <section id="projeler" className="border-b border-hairline bg-alabaster">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
            <div>
              <div className="font-mono text-xs tracking-[0.18em] uppercase text-oak">
                03 / SEÇKİN PROJELER
              </div>
              <h2 className="mt-3 text-3xl font-light text-charcoal sm:text-4xl">
                Atölyeden <span className="font-serif italic text-oak">Mekâna</span> Uygulamalar
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`border px-4 py-2 font-mono text-xs transition ${
                    activeCategory === cat.key
                      ? 'border-charcoal bg-charcoal text-alabaster'
                      : 'border-hairline bg-alabaster text-warmGray hover:border-charcoal hover:text-charcoal'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredProjects.map((prj) => (
              <button
                key={prj._id}
                type="button"
                onClick={() => setSelectedProject(prj)}
                className="group overflow-hidden border border-hairline bg-alabaster text-left transition hover:border-oak"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-stoneBg">
                  <img
                    src={prj.coverImageUrl}
                    alt={prj.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between font-mono text-[11px] text-warmGray">
                    <span className="text-oak">{prj.categoryLabel}</span>
                    <span>{prj.location}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-medium text-charcoal">{prj.title}</h3>
                  <p className="mt-2 text-sm text-warmGray">{prj.material}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 04 / ÜRETİM SÜRECİ */}
      <section id="surec" className="border-b border-hairline bg-stoneBg">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="border-b border-hairline pb-8">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-oak">
              04 / ÜRETİM SÜRECİ
            </div>
            <h2 className="mt-3 text-3xl font-light text-charcoal sm:text-4xl">
              Şeffaf &amp; <span className="font-serif italic text-oak">Disiplinli</span> İş Akışı
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 border-t border-l border-hairline sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step._id}
                className="border-r border-b border-hairline bg-alabaster p-7"
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold text-charcoal">{step.stepNumber}</span>
                  <span className="text-oak">{step.tag}</span>
                </div>
                <h3 className="mt-5 text-lg font-medium text-charcoal">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-warmGray">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. 05 / SİPARİŞ & TEKLİF FORMU + İLETİŞİM */}
      <section id="siparis" className="border-b border-hairline bg-alabaster">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          {/* Sol: İletişim */}
          <div className="border-b border-hairline px-6 py-20 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-12">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-oak">
              05 / SİPARİŞ &amp; İLETİŞİM
            </div>
            <h2 className="mt-3 text-3xl font-light text-charcoal sm:text-4xl">
              Projeniz İçin <span className="font-serif italic text-oak">Teklif</span> Alın
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-warmGray">
              Sipariş ve üretim taleplerinizi formu doldurarak iletin; teknik ekibimiz ölçü, malzeme ve termin bilgisiyle en kısa sürede dönüş yapsın.
            </p>

            <div className="mt-10 space-y-5 border-t border-hairline pt-8 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-oak" />
                <div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-warmGray">
                    ATÖLYE ADRESİ
                  </div>
                  <div className="mt-1 text-charcoal">{settings.contact.address}</div>
                  <div className="mt-1 font-mono text-xs text-warmGray">
                    {settings.contact.coordinates}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-oak" />
                <div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-warmGray">
                    TELEFON &amp; WHATSAPP
                  </div>
                  <a
                    href={`tel:${settings.contact.phone}`}
                    className="mt-1 block font-medium text-charcoal hover:text-oak"
                  >
                    {settings.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-oak" />
                <div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-warmGray">
                    E-POSTA
                  </div>
                  <a
                    href={`mailto:${settings.contact.email}`}
                    className="mt-1 block text-charcoal hover:text-oak"
                  >
                    {settings.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-oak" />
                <div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-warmGray">
                    ÇALIŞMA SAATLERİ
                  </div>
                  <div className="mt-1 text-charcoal">{settings.contact.workingHours}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Sağ: Sipariş / Teklif Formu */}
          <div className="px-6 py-20 lg:col-span-7 lg:pl-12">
            <form onSubmit={handleFormSubmit} className="space-y-5">
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                value={formState.website}
                onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[11px] tracking-widest uppercase text-warmGray">
                    Ad Soyad / Firma *
                  </label>
                  <input
                    required
                    value={formState.fullName}
                    onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                    placeholder="Örn: Mimar Ahmet Yılmaz"
                    className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] tracking-widest uppercase text-warmGray">
                    Telefon veya E-posta *
                  </label>
                  <input
                    required
                    value={formState.contactInfo}
                    onChange={(e) => setFormState({ ...formState, contactInfo: e.target.value })}
                    placeholder="05XX XXX XX XX"
                    className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[11px] tracking-widest uppercase text-warmGray">
                    Hizmet Türü
                  </label>
                  <select
                    value={formState.serviceName}
                    onChange={(e) => setFormState({ ...formState, serviceName: e.target.value })}
                    className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                  >
                    {services.map((s) => (
                      <option key={s._id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-[11px] tracking-widest uppercase text-warmGray">
                    Tercih Edilen Malzeme
                  </label>
                  <select
                    value={formState.materialName}
                    onChange={(e) => setFormState({ ...formState, materialName: e.target.value })}
                    className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                  >
                    {materials.map((m) => (
                      <option key={m._id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] tracking-widest uppercase text-warmGray">
                  Proje Ölçeği
                </label>
                <select
                  value={formState.projectScale}
                  onChange={(e) => setFormState({ ...formState, projectScale: e.target.value })}
                  className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                >
                  <option>Mimarlık / İç Mimarlık Ofisi</option>
                  <option>Kurumsal / Ticari Proje</option>
                  <option>Bireysel / Özel Konut</option>
                  <option>Seri / Fason Üretim</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] tracking-widest uppercase text-warmGray">
                  Sipariş / Proje Detayları *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formState.details}
                  onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                  placeholder="Ölçüler, adet, kalınlık ve beklenen teslimat tarihi hakkında kısa bilgi..."
                  className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                />
              </div>

              {submitResult && (
                <div
                  className={`flex items-center gap-2 border px-4 py-3 text-sm ${
                    submitResult.ok
                      ? 'border-oak bg-stoneBg text-charcoal'
                      : 'border-red-300 bg-red-50 text-red-800'
                  }`}
                >
                  {submitResult.ok && <CheckCircle2 className="h-4 w-4 text-oak" />}
                  <span>{submitResult.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 bg-charcoal px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-alabaster transition hover:bg-oakDark disabled:opacity-60 sm:w-auto"
              >
                {submitting ? 'Gönderiliyor...' : 'Talebi Gönder'}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-charcoal text-alabaster">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="text-sm font-semibold tracking-[0.16em]">{settings.brandName}</div>
            <div className="mt-1 font-mono text-[10px] tracking-[0.16em] text-oak">
              {settings.brandSubtitle}
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-alabaster/70">
              {settings.seo.metaDescription}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[11px] tracking-widest uppercase text-oak">
              HIZLI BAĞLANTILAR
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-alabaster/75">
              <li><a href="#hakkimizda" className="hover:text-alabaster">Hakkımızda</a></li>
              <li><a href="#hizmetler" className="hover:text-alabaster">Hizmetlerimiz</a></li>
              <li><a href="#malzemeler" className="hover:text-alabaster">Malzeme Kütüphanesi</a></li>
              <li><a href="#projeler" className="hover:text-alabaster">Seçkin Projeler</a></li>
              <li><a href="#siparis" className="hover:text-alabaster">Sipariş &amp; Teklif</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[11px] tracking-widest uppercase text-oak">
              İLETİŞİM
            </div>
            <div className="mt-4 space-y-2 text-sm text-alabaster/75">
              <div>{settings.contact.address}</div>
              <div>{settings.contact.phone}</div>
              <div>{settings.contact.email}</div>
            </div>
          </div>
        </div>

        <div className="border-t border-alabaster/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-alabaster/50 sm:flex-row">
            <span>© {new Date().getFullYear()} {settings.brandName}. Tüm hakları saklıdır.</span>
            <Link href="/admin" className="font-mono hover:text-oak">
              Yönetim Paneli
            </Link>
          </div>
        </div>
      </footer>

      {/* HİZMET DETAY MODALI */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="w-full max-w-2xl border border-hairline bg-alabaster p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-hairline pb-4">
              <div>
                <div className="font-mono text-xs text-oak">HİZMET {selectedService.code}</div>
                <h3 className="mt-1 text-2xl font-medium text-charcoal">{selectedService.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="border border-hairline p-2 text-warmGray hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-warmGray">
              {selectedService.fullDescription}
            </p>

            <div className="mt-6 space-y-4 border-t border-hairline pt-5 text-sm">
              <div className="flex items-start gap-3">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-oak" />
                <div>
                  <span className="font-mono text-[11px] uppercase text-warmGray">Malzeme Uyumu: </span>
                  <span className="text-charcoal">{selectedService.materials}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sliders className="mt-0.5 h-4 w-4 shrink-0 text-oak" />
                <div>
                  <span className="font-mono text-[11px] uppercase text-warmGray">İşleme Hassasiyeti: </span>
                  <span className="text-charcoal">{selectedService.tolerance}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-oak" />
                <div>
                  <span className="font-mono text-[11px] uppercase text-warmGray">Teslimat Kapsamı: </span>
                  <span className="text-charcoal">{selectedService.scope}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="border border-hairline px-5 py-2.5 text-xs font-medium text-warmGray hover:text-charcoal"
              >
                Kapat
              </button>
              <a
                href="#siparis"
                onClick={() => {
                  setFormState((p) => ({ ...p, serviceName: selectedService.name }));
                  setSelectedService(null);
                }}
                className="bg-charcoal px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-alabaster hover:bg-oakDark"
              >
                Bu Hizmet İçin Teklif Al
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PROJE LIGHTBOX MODALI */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-hairline bg-alabaster md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-stoneBg md:col-span-7">
              <img
                src={selectedProject.coverImageUrl}
                alt={selectedProject.title}
                className="h-full max-h-[520px] w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between p-7 md:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-oak">{selectedProject.categoryLabel}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="border border-hairline p-1.5 text-warmGray hover:text-charcoal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <h3 className="mt-3 text-2xl font-medium text-charcoal">
                  {selectedProject.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-warmGray">
                  {selectedProject.architecturalNote}
                </p>

                <dl className="mt-6 space-y-3 border-t border-hairline pt-5 text-xs">
                  <div>
                    <dt className="font-mono uppercase text-warmGray">Konum</dt>
                    <dd className="mt-0.5 text-sm text-charcoal">{selectedProject.location}</dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase text-warmGray">Malzeme</dt>
                    <dd className="mt-0.5 text-sm text-charcoal">{selectedProject.material}</dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase text-warmGray">Teknik</dt>
                    <dd className="mt-0.5 text-sm text-charcoal">{selectedProject.technique}</dd>
                  </div>
                </dl>
              </div>

              <a
                href="#siparis"
                onClick={() => setSelectedProject(null)}
                className="mt-6 inline-flex items-center justify-center gap-2 bg-charcoal px-5 py-3 text-xs font-semibold tracking-wider uppercase text-alabaster hover:bg-oakDark"
              >
                Benzer Proje İçin Teklif Al <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
