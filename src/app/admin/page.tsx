'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Settings,
  Wrench,
  Layers,
  FolderKanban,
  Inbox,
  LogOut,
  ExternalLink,
  Save,
  Trash2,
  Plus,
  Ruler,
  SlidersHorizontal,
} from 'lucide-react';
import { EbatlamaFormsAdmin, EbatlamaSettingsAdmin } from '@/components/admin/EbatlamaAdminPanel';

type Tab =
  | 'dashboard'
  | 'ebatlama'
  | 'ebatlamaSettings'
  | 'settings'
  | 'services'
  | 'materials'
  | 'projects'
  | 'quotes';

const STATUS_LABELS: Record<string, string> = {
  new: 'Yeni',
  reviewing: 'İnceleniyor',
  quoted: 'Teklif Verildi',
  completed: 'Tamamlandı',
  archived: 'Arşiv',
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('dashboard');
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);
  const [toast, setToast] = useState('');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [dashboard, setDashboard] = useState<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [settings, setSettings] = useState<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [items, setItems] = useState<any[]>([]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadTabData = useCallback(
    async (activeTab: Tab) => {
      setLoading(true);
      try {
        if (activeTab === 'dashboard') {
          const res = await fetch('/api/admin/dashboard');
          if (res.status === 401) {
            router.push('/admin/login');
            return;
          }
          const json = await res.json();
          setDashboard(json);
          setDemoMode(Boolean(json.demoMode));
        } else if (activeTab === 'settings') {
          const res = await fetch('/api/admin/settings');
          if (res.status === 401) {
            router.push('/admin/login');
            return;
          }
          const json = await res.json();
          setSettings(json.data);
          setDemoMode(Boolean(json.demoMode));
        } else if (activeTab === 'ebatlama' || activeTab === 'ebatlamaSettings') {
          // Kendi bileşeni içinde yüklenir
        } else {
          const res = await fetch(`/api/admin/${activeTab}`);
          if (res.status === 401) {
            router.push('/admin/login');
            return;
          }
          const json = await res.json();
          setItems(json.data || []);
          setDemoMode(Boolean(json.demoMode));
        }
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  useEffect(() => {
    loadTabData(tab);
  }, [tab, loadTabData]);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    const json = await res.json();
    showToast(res.ok ? 'Site ayarları kaydedildi.' : json.message || 'Kaydedilemedi.');
  }

  async function handleQuoteStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/quotes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (res.ok) {
      setItems((prev) => prev.map((q) => (q._id === id ? { ...q, status } : q)));
      showToast('Talep durumu güncellendi.');
    } else {
      showToast(json.message || 'Güncellenemedi.');
    }
  }

  async function handleDelete(resource: string, id: string) {
    if (!confirm('Bu kaydı silmek istediğinize emin misiniz?')) return;
    const res = await fetch(`/api/admin/${resource}/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item._id !== id));
      showToast('Kayıt silindi.');
    } else {
      showToast(json.message || 'Silinemedi.');
    }
  }

  async function handleQuickAddService() {
    const name = prompt('Yeni hizmet adı:');
    if (!name) return;
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const res = await fetch('/api/admin/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        order: items.length + 1,
        code: String(items.length + 1).padStart(2, '0'),
        name,
        slug: slug || `hizmet-${Date.now()}`,
        shortDescription: 'Kısa hizmet açıklaması.',
        fullDescription: 'Detaylı hizmet açıklaması.',
        materials: 'Masif Meşe, MDF, Huş Plywood',
        tolerance: '±0.1 mm CNC hassasiyeti',
        scope: 'Üretim ve teslimat.',
        isActive: true,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      loadTabData('services');
      showToast('Hizmet eklendi.');
    } else {
      showToast(json.message || 'Eklenemedi.');
    }
  }

  const navItems: Array<{ key: Tab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { key: 'dashboard', label: 'Genel Bakış', icon: LayoutDashboard },
    { key: 'ebatlama', label: 'Ebatlama Formları', icon: Ruler },
    { key: 'ebatlamaSettings', label: 'PVC & Malzeme Tipleri', icon: SlidersHorizontal },
    { key: 'quotes', label: 'Teklif Talepleri', icon: Inbox },
    { key: 'settings', label: 'Site Ayarları', icon: Settings },
    { key: 'services', label: 'Hizmetler', icon: Wrench },
    { key: 'materials', label: 'Malzemeler', icon: Layers },
    { key: 'projects', label: 'Projeler', icon: FolderKanban },
  ];

  return (
    <div className="flex min-h-screen bg-stoneBg text-charcoal">
      {/* Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col justify-between border-r border-hairline bg-alabaster">
        <div>
          <div className="border-b border-hairline p-6">
            <div className="text-xs font-semibold tracking-[0.16em]">MEŞE AHŞAP</div>
            <div className="mt-1 font-mono text-[10px] tracking-widest text-oak">ADMIN CMS</div>
          </div>
          <nav className="p-3 space-y-1">
            {navItems.map((n) => {
              const Icon = n.icon;
              const active = tab === n.key;
              return (
                <button
                  key={n.key}
                  type="button"
                  onClick={() => setTab(n.key)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition ${
                    active
                      ? 'bg-charcoal text-alabaster'
                      : 'text-warmGray hover:bg-stoneBg hover:text-charcoal'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{n.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-hairline p-4 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 text-xs text-warmGray hover:text-charcoal"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Siteyi Görüntüle
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 px-3 py-2 text-xs text-warmGray hover:text-red-700"
          >
            <LogOut className="h-3.5 w-3.5" /> Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {demoMode && (
          <div className="mb-6 border border-oak bg-alabaster px-5 py-3 text-xs text-charcoal">
            <strong className="font-mono text-oak">ÖNİZLEME MODU:</strong> `MONGODB_URI` henüz tanımlı değil. Veriler varsayılan şablondan gösteriliyor; kalıcı kayıt için Vercel ortam değişkenlerine MongoDB Atlas bağlantısını ekleyin.
          </div>
        )}

        {toast && (
          <div className="mb-6 border border-charcoal bg-charcoal px-5 py-3 text-xs text-alabaster">
            {toast}
          </div>
        )}

        {tab === 'ebatlama' ? (
          <EbatlamaFormsAdmin onToast={showToast} />
        ) : tab === 'ebatlamaSettings' ? (
          <EbatlamaSettingsAdmin onToast={showToast} />
        ) : loading ? (
          <div className="py-20 text-center font-mono text-xs text-warmGray">Yükleniyor...</div>
        ) : tab === 'dashboard' && dashboard ? (
          <div>
            <h1 className="text-2xl font-light">Genel Bakış</h1>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="border border-hairline bg-alabaster p-6">
                <div className="font-mono text-[11px] uppercase text-warmGray">Yeni Talepler</div>
                <div className="mt-2 font-mono text-3xl font-semibold text-oak">
                  {dashboard.stats.newQuotes}
                </div>
              </div>
              <div className="border border-hairline bg-alabaster p-6">
                <div className="font-mono text-[11px] uppercase text-warmGray">Toplam Talep</div>
                <div className="mt-2 font-mono text-3xl font-semibold">
                  {dashboard.stats.totalQuotes}
                </div>
              </div>
              <div className="border border-hairline bg-alabaster p-6">
                <div className="font-mono text-[11px] uppercase text-warmGray">Aktif Hizmet</div>
                <div className="mt-2 font-mono text-3xl font-semibold">
                  {dashboard.stats.services}
                </div>
              </div>
              <div className="border border-hairline bg-alabaster p-6">
                <div className="font-mono text-[11px] uppercase text-warmGray">Yayındaki Proje</div>
                <div className="mt-2 font-mono text-3xl font-semibold">
                  {dashboard.stats.projects}
                </div>
              </div>
            </div>
          </div>
        ) : tab === 'settings' && settings ? (
          <form onSubmit={handleSaveSettings} className="max-w-3xl space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-light">Site &amp; İletişim Ayarları</h1>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-alabaster hover:bg-oakDark"
              >
                <Save className="h-3.5 w-3.5" /> Kaydet
              </button>
            </div>

            <div className="space-y-4 border border-hairline bg-alabaster p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-warmGray">Marka Adı</label>
                  <input
                    value={settings.brandName || ''}
                    onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                    className="mt-1.5 w-full border border-hairline px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-warmGray">Alt Başlık</label>
                  <input
                    value={settings.brandSubtitle || ''}
                    onChange={(e) => setSettings({ ...settings, brandSubtitle: e.target.value })}
                    className="mt-1.5 w-full border border-hairline px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-warmGray">Hero Açıklama</label>
                <textarea
                  rows={3}
                  value={settings.hero?.description || ''}
                  onChange={(e) =>
                    setSettings({ ...settings, hero: { ...settings.hero, description: e.target.value } })
                  }
                  className="mt-1.5 w-full border border-hairline px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-warmGray">Telefon</label>
                  <input
                    value={settings.contact?.phone || ''}
                    onChange={(e) =>
                      setSettings({ ...settings, contact: { ...settings.contact, phone: e.target.value } })
                    }
                    className="mt-1.5 w-full border border-hairline px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-warmGray">E-posta</label>
                  <input
                    value={settings.contact?.email || ''}
                    onChange={(e) =>
                      setSettings({ ...settings, contact: { ...settings.contact, email: e.target.value } })
                    }
                    className="mt-1.5 w-full border border-hairline px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-warmGray">Adres</label>
                <input
                  value={settings.contact?.address || ''}
                  onChange={(e) =>
                    setSettings({ ...settings, contact: { ...settings.contact, address: e.target.value } })
                  }
                  className="mt-1.5 w-full border border-hairline px-3 py-2 text-sm"
                />
              </div>
            </div>
          </form>
        ) : tab === 'quotes' ? (
          <div>
            <h1 className="text-2xl font-light">Sipariş &amp; Teklif Gelen Kutusu</h1>
            {items.length === 0 ? (
              <div className="mt-6 border border-hairline bg-alabaster p-10 text-center text-sm text-warmGray">
                Henüz gelen bir sipariş veya teklif talebi yok.
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {items.map((q) => (
                  <div key={q._id} className="border border-hairline bg-alabaster p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3">
                      <div>
                        <span className="font-medium text-charcoal">{q.fullName}</span>
                        <span className="ml-3 font-mono text-xs text-warmGray">{q.contactInfo}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <select
                          value={q.status}
                          onChange={(e) => handleQuoteStatus(q._id, e.target.value)}
                          className="border border-hairline bg-stoneBg px-3 py-1.5 font-mono text-xs"
                        >
                          {Object.entries(STATUS_LABELS).map(([k, v]) => (
                            <option key={k} value={k}>
                              {v}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDelete('quotes', q._id)}
                          className="p-1.5 text-warmGray hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-oak">
                      <span>Hizmet: {q.serviceName}</span>
                      <span>Malzeme: {q.materialName}</span>
                      <span>Ölçek: {q.projectScale}</span>
                    </div>
                    <p className="mt-3 text-sm text-warmGray">{q.details}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-light capitalize">
                {tab === 'services' ? 'Hizmetler' : tab === 'materials' ? 'Malzemeler' : 'Projeler'}
              </h1>
              {tab === 'services' && (
                <button
                  type="button"
                  onClick={handleQuickAddService}
                  className="inline-flex items-center gap-2 bg-charcoal px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-alabaster hover:bg-oakDark"
                >
                  <Plus className="h-3.5 w-3.5" /> Yeni Ekle
                </button>
              )}
            </div>

            <div className="mt-6 border border-hairline bg-alabaster">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between border-b border-hairline px-6 py-4 last:border-b-0"
                >
                  <div>
                    <div className="font-mono text-[11px] text-oak">
                      {item.code || item.categoryLabel || ''}
                    </div>
                    <div className="text-sm font-medium text-charcoal">
                      {item.name || item.title}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(tab, item._id)}
                    className="p-2 text-warmGray hover:text-red-700"
                    title="Sil"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
