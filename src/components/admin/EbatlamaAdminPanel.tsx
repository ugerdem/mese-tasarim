'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  FileSpreadsheet,
  Printer,
  Trash2,
  Eye,
  Plus,
  X,
  Search,
} from 'lucide-react';
import EbatTable from '@/components/ebatlama/EbatTable';
import {
  EBATLAMA_STATUS_LABEL,
  compactRows,
  formatDateTimeTR,
  exportFormToExcel,
  exportFormRowsToExcel,
  exportFormsListToExcel,
  type EbatlamaFormDoc,
} from '@/lib/ebatlama-utils';

export function EbatlamaFormsAdmin({ onToast }: { onToast: (msg: string) => void }) {
  const [forms, setForms] = useState<EbatlamaFormDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedForm, setSelectedForm] = useState<EbatlamaFormDoc | null>(null);

  const loadForms = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ebatlama/forms');
      const json = await res.json();
      setForms(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadForms();
  }, [loadForms]);

  async function handleStatusChange(id: string, durum: string) {
    const res = await fetch(`/api/ebatlama/forms/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ durum }),
    });
    if (res.ok) {
      setForms((prev) =>
        prev.map((f) => (f._id === id ? { ...f, durum: durum as EbatlamaFormDoc['durum'] } : f))
      );
      if (selectedForm?._id === id) {
        setSelectedForm({ ...selectedForm, durum: durum as EbatlamaFormDoc['durum'] });
      }
      onToast('Form durumu güncellendi.');
    } else {
      onToast('Durum güncellenemedi.');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Bu ebatlama formunu silmek istediğinize emin misiniz?')) return;
    const res = await fetch(`/api/ebatlama/forms/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setForms((prev) => prev.filter((f) => f._id !== id));
      if (selectedForm?._id === id) setSelectedForm(null);
      onToast('Form silindi.');
    }
  }

  const filtered = forms.filter((f) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      f.formNo.toLowerCase().includes(q) ||
      f.firma.toLowerCase().includes(q) ||
      f.yetkili.toLowerCase().includes(q) ||
      f.telefon.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return <div className="py-16 text-center font-mono text-xs text-warmGray">Yükleniyor...</div>;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-light">Ebatlama Formları ({forms.length})</h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-warmGray" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Form No, firma, yetkili..."
              className="border border-hairline bg-alabaster py-2 pr-3 pl-9 text-xs outline-none focus:border-charcoal"
            />
          </div>
          {forms.length > 0 && (
            <button
              type="button"
              onClick={() => exportFormsListToExcel(filtered)}
              className="inline-flex items-center gap-1.5 border border-charcoal bg-charcoal px-4 py-2 font-mono text-xs text-alabaster hover:bg-oakDark hover:border-oakDark"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" /> Liste Excel
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 border border-hairline bg-alabaster p-10 text-center text-sm text-warmGray">
          Henüz kayıtlı ebatlama formu bulunmuyor.
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto border border-hairline bg-alabaster">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b border-hairline bg-stoneBg font-mono text-[10px] uppercase text-warmGray">
                <th className="px-4 py-3 text-left">Form No</th>
                <th className="px-4 py-3 text-left">Firma</th>
                <th className="px-4 py-3 text-left">Yetkili / Tel</th>
                <th className="px-4 py-3 text-left">Tarih</th>
                <th className="px-4 py-3 text-left">Durum</th>
                <th className="px-4 py-3 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((f) => (
                <tr key={f._id} className="border-b border-hairline last:border-b-0">
                  <td className="px-4 py-3 font-mono font-semibold text-oak">{f.formNo}</td>
                  <td className="px-4 py-3 font-medium">{f.firma}</td>
                  <td className="px-4 py-3 text-warmGray">
                    {f.yetkili} · {f.telefon}
                  </td>
                  <td className="px-4 py-3 font-mono text-warmGray">
                    {formatDateTimeTR(f.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={f.durum}
                      onChange={(e) => handleStatusChange(f._id, e.target.value)}
                      className="border border-hairline bg-stoneBg px-2.5 py-1 font-mono text-xs"
                    >
                      {Object.entries(EBATLAMA_STATUS_LABEL).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedForm(f)}
                        className="p-1.5 text-warmGray hover:text-charcoal"
                        title="Detay"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => exportFormToExcel(f)}
                        className="p-1.5 text-warmGray hover:text-oak"
                        title="Excel İndir"
                      >
                        <FileSpreadsheet className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(f._id)}
                        className="p-1.5 text-warmGray hover:text-red-700"
                        title="Sil"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Form Detay Modalı */}
      {selectedForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4"
          onClick={() => setSelectedForm(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-hairline bg-alabaster p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
              <div>
                <div className="font-mono text-sm font-semibold text-oak">{selectedForm.formNo}</div>
                <div className="text-lg font-medium">{selectedForm.firma}</div>
                <div className="text-xs text-warmGray">
                  {selectedForm.yetkili} · {selectedForm.telefon} {selectedForm.adres ? `· ${selectedForm.adres}` : ''}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => exportFormToExcel(selectedForm)}
                  className="inline-flex items-center gap-1.5 border border-hairline px-3 py-2 font-mono text-xs hover:border-charcoal"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" /> Excel
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 border border-hairline px-3 py-2 font-mono text-xs hover:border-charcoal"
                >
                  <Printer className="h-3.5 w-3.5" /> Yazdır
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedForm(null)}
                  className="border border-hairline p-2 text-warmGray hover:text-charcoal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {selectedForm.notlar && (
              <div className="mt-4 border border-hairline bg-stoneBg px-4 py-2.5 text-xs">
                <strong>Notlar:</strong> {selectedForm.notlar}
              </div>
            )}

            <div className="mt-6 space-y-5">
              {Array.from(
                compactRows(selectedForm.rows || []).reduce((map, row) => {
                  const key = (row.malzeme || '').trim() || 'Belirtilmedi';
                  if (!map.has(key)) map.set(key, []);
                  map.get(key)!.push(row);
                  return map;
                }, new Map<string, typeof selectedForm.rows>())
              ).map(([malzeme, rows]) => (
                <div key={malzeme} className="border border-hairline">
                  <div className="flex items-center justify-between border-b border-hairline bg-stoneBg px-4 py-2.5 text-xs">
                    <span>
                      <strong className="font-mono text-oak">MALZEME:</strong> {malzeme} ({rows.length} satır)
                    </span>
                    <button
                      type="button"
                      onClick={() => exportFormRowsToExcel(selectedForm, rows, malzeme)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-charcoal hover:text-oak"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5" /> Grup Excel
                    </button>
                  </div>
                  <EbatTable rows={rows} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function EbatlamaSettingsAdmin({ onToast }: { onToast: (msg: string) => void }) {
  const [pvcList, setPvcList] = useState<string[]>([]);
  const [malzemeList, setMalzemeList] = useState<string[]>([]);
  const [newPvc, setNewPvc] = useState('');
  const [newMalzeme, setNewMalzeme] = useState('');

  const loadAll = useCallback(async () => {
    const [pvcRes, matRes] = await Promise.all([
      fetch('/api/ebatlama/settings/pvc-tipleri').then((r) => r.json()),
      fetch('/api/ebatlama/settings/malzeme-tipleri').then((r) => r.json()),
    ]);
    setPvcList(pvcRes.values || []);
    setMalzemeList(matRes.values || []);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function addItem(slug: 'pvc-tipleri' | 'malzeme-tipleri', ad: string) {
    if (!ad.trim()) return;
    const res = await fetch(`/api/ebatlama/settings/${slug}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ad }),
    });
    const json = await res.json();
    if (res.ok) {
      if (slug === 'pvc-tipleri') {
        setPvcList(json.values);
        setNewPvc('');
      } else {
        setMalzemeList(json.values);
        setNewMalzeme('');
      }
      onToast(json.message);
    } else {
      onToast(json.error || 'Eklenemedi');
    }
  }

  async function deleteItem(slug: 'pvc-tipleri' | 'malzeme-tipleri', ad: string) {
    if (!confirm(`"${ad}" kaydını silmek istediğinize emin misiniz?`)) return;
    const res = await fetch(
      `/api/ebatlama/settings/${slug}?ad=${encodeURIComponent(ad)}`,
      { method: 'DELETE' }
    );
    const json = await res.json();
    if (res.ok) {
      if (slug === 'pvc-tipleri') setPvcList(json.values);
      else setMalzemeList(json.values);
      onToast(json.message);
    } else {
      onToast(json.error || 'Silinemedi');
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* PVC Tipleri */}
      <div className="border border-hairline bg-alabaster p-6">
        <h2 className="text-lg font-medium">PVC Tipleri</h2>
        <div className="mt-4 flex gap-2">
          <input
            value={newPvc}
            onChange={(e) => setNewPvc(e.target.value)}
            placeholder="Örn: 1mm PVC"
            className="flex-1 border border-hairline px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => addItem('pvc-tipleri', newPvc)}
            className="inline-flex items-center gap-1 bg-charcoal px-4 py-2 text-xs font-semibold uppercase text-alabaster hover:bg-oakDark"
          >
            <Plus className="h-3.5 w-3.5" /> Ekle
          </button>
        </div>
        <ul className="mt-4 divide-y divide-hairline border border-hairline">
          {pvcList.map((item) => (
            <li key={item} className="flex items-center justify-between px-4 py-2.5 text-sm">
              <span>{item}</span>
              <button
                type="button"
                onClick={() => deleteItem('pvc-tipleri', item)}
                className="text-warmGray hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Malzeme Tipleri */}
      <div className="border border-hairline bg-alabaster p-6">
        <h2 className="text-lg font-medium">Ebatlama Malzeme Tipleri</h2>
        <div className="mt-4 flex gap-2">
          <input
            value={newMalzeme}
            onChange={(e) => setNewMalzeme(e.target.value)}
            placeholder="Örn: Huş Kontrplak"
            className="flex-1 border border-hairline px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => addItem('malzeme-tipleri', newMalzeme)}
            className="inline-flex items-center gap-1 bg-charcoal px-4 py-2 text-xs font-semibold uppercase text-alabaster hover:bg-oakDark"
          >
            <Plus className="h-3.5 w-3.5" /> Ekle
          </button>
        </div>
        <ul className="mt-4 divide-y divide-hairline border border-hairline">
          {malzemeList.map((item) => (
            <li key={item} className="flex items-center justify-between px-4 py-2.5 text-sm">
              <span>{item}</span>
              <button
                type="button"
                onClick={() => deleteItem('malzeme-tipleri', item)}
                className="text-warmGray hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
