'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Search, Trash2, X, CheckCircle2 } from 'lucide-react';
import EbatTable from '@/components/ebatlama/EbatTable';
import { compactRows, type EbatRow } from '@/lib/ebatlama-utils';

const MAX_ROWS = 44;

const EMPTY_ROW_DRAFT: EbatRow = {
  malzeme: '',
  pvc: '',
  boy1: '',
  en1: '',
  adet: '1',
  pvcBoy1: false,
  pvcBoy2: false,
  pvcEn1: false,
  pvcEn2: false,
};

function onlyDigits(v: string) {
  return String(v ?? '').replace(/[^\d]/g, '');
}

export default function EbatlamaFormPage() {
  const router = useRouter();
  const [pvcOptions, setPvcOptions] = useState<string[]>(['0.40mm PVC', '0.80mm PVC', '2mm PVC']);
  const [malzemeOptions, setMalzemeOptions] = useState<string[]>(['MDFLAM', 'SUNTALAM', 'Masif Panel']);

  const [form, setForm] = useState({
    firma: '',
    telefon: '',
    yetkili: '',
    adres: '',
    notlar: '',
    rows: [] as EbatRow[],
  });

  const [showRowModal, setShowRowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [rowDraft, setRowDraft] = useState<EbatRow>(EMPTY_ROW_DRAFT);
  const [modalRows, setModalRows] = useState<EbatRow[]>([]);
  const [rowErrors, setRowErrors] = useState<string[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [createdFormNo, setCreatedFormNo] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/ebatlama/settings/pvc-tipleri')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.values) && d.values.length) setPvcOptions(d.values);
      })
      .catch(() => {});

    fetch('/api/ebatlama/settings/malzeme-tipleri')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.values) && d.values.length) setMalzemeOptions(d.values);
      })
      .catch(() => {});
  }, []);

  function openNewRowModal() {
    setEditingIndex(null);
    setRowErrors([]);
    setRowDraft(EMPTY_ROW_DRAFT);
    setModalRows([]);
    setShowRowModal(true);
  }

  function openEditRowModal(idx: number) {
    const row = form.rows[idx];
    setEditingIndex(idx);
    setRowErrors([]);
    setRowDraft({ ...row, adet: String(row.adet || '') });
    setShowRowModal(true);
  }

  function closeRowModal() {
    setShowRowModal(false);
    setEditingIndex(null);
    setRowErrors([]);
    setModalRows([]);
  }

  function validateRowDraft(draft: EbatRow): string[] {
    const errs: string[] = [];
    if (!draft.malzeme.trim()) errs.push('Malzeme cinsi zorunlu');
    if (!draft.pvc) errs.push('PVC tipi seçmelisiniz');
    if (!draft.boy1.trim() || Number(draft.boy1) <= 0) errs.push('Boy (mm) 0’dan büyük olmalı');
    if (!draft.en1.trim() || Number(draft.en1) <= 0) errs.push('En (mm) 0’dan büyük olmalı');
    if (!String(draft.adet).trim() || Number(draft.adet) <= 0) errs.push('Adet 0’dan büyük olmalı');
    return errs;
  }

  function saveRow() {
    if (editingIndex === null && form.rows.length + modalRows.length >= MAX_ROWS) {
      setRowErrors([`En fazla ${MAX_ROWS} satır ekleyebilirsiniz`]);
      return;
    }

    const lockedBase = editingIndex === null && modalRows.length > 0 ? modalRows[0] : null;
    const draftToValidate = lockedBase
      ? { ...rowDraft, malzeme: lockedBase.malzeme, pvc: lockedBase.pvc }
      : rowDraft;

    const errs = validateRowDraft(draftToValidate);
    setRowErrors(errs);
    if (errs.length) return;

    const normalized: EbatRow = {
      malzeme: draftToValidate.malzeme.trim(),
      pvc: draftToValidate.pvc,
      boy1: draftToValidate.boy1.trim(),
      en1: draftToValidate.en1.trim(),
      adet: Number(draftToValidate.adet),
      pvcBoy1: draftToValidate.pvcBoy1 === true,
      pvcBoy2: draftToValidate.pvcBoy2 === true,
      pvcEn1: draftToValidate.pvcEn1 === true,
      pvcEn2: draftToValidate.pvcEn2 === true,
    };

    if (editingIndex === null) {
      setModalRows((prev) => [...prev, normalized]);
      setRowErrors([]);
      setRowDraft({ ...EMPTY_ROW_DRAFT, malzeme: normalized.malzeme, pvc: normalized.pvc });
      return;
    }

    setForm((f) => {
      const next = [...f.rows];
      next[editingIndex] = normalized;
      return { ...f, rows: next };
    });
    closeRowModal();
  }

  function transferModalRowsToMainTable() {
    if (modalRows.length === 0) {
      setRowErrors(['Önce en az bir satır ekleyin']);
      return;
    }
    if (form.rows.length + modalRows.length > MAX_ROWS) {
      setRowErrors([`En fazla ${MAX_ROWS} satır ekleyebilirsiniz`]);
      return;
    }
    setForm((f) => ({ ...f, rows: [...f.rows, ...modalRows] }));
    closeRowModal();
  }

  function deleteRow(idx: number) {
    if (!confirm('Bu satırı silmek istediğinize emin misiniz?')) return;
    setForm((f) => ({ ...f, rows: f.rows.filter((_, i) => i !== idx) }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: string[] = [];
    if (!form.firma.trim()) errs.push('Firma adı zorunlu');
    if (!form.telefon.trim()) errs.push('Telefon zorunlu');
    if (!form.yetkili.trim()) errs.push('Yetkili zorunlu');
    const rows = compactRows(form.rows);
    if (rows.length === 0) errs.push('En az bir ebat satırı girmelisiniz');

    setErrors(errs);
    if (errs.length) return;

    setSubmitting(true);
    try {
      const pvcSecim = Array.from(new Set(rows.map((r) => r.pvc).filter(Boolean)));
      const res = await fetch('/api/ebatlama/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firma: form.firma.trim(),
          telefon: form.telefon.trim(),
          yetkili: form.yetkili.trim(),
          adres: form.adres.trim(),
          notlar: form.notlar,
          pvcSecim,
          rows,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrors([json.error || 'Form kaydedilemedi']);
        return;
      }
      setCreatedFormNo(json.formNo);
    } catch {
      setErrors(['Sunucuya bağlanılamadı']);
    } finally {
      setSubmitting(false);
    }
  }

  const rowsByMalzeme = useMemo(() => {
    const map = new Map<string, Array<EbatRow & { __sourceIndex: number }>>();
    form.rows.forEach((row, idx) => {
      const key = (row.malzeme || '').trim() || 'Malzeme belirtilmedi';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push({ ...row, __sourceIndex: idx });
    });
    return Array.from(map.entries());
  }, [form.rows]);

  const isPopupLocked = editingIndex === null && modalRows.length > 0;
  const popupPreviewRows = editingIndex === null ? modalRows : [rowDraft];

  return (
    <div className="min-h-screen bg-alabaster text-charcoal">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-alabaster/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 border border-hairline px-3 py-2 font-mono text-xs text-warmGray hover:border-charcoal hover:text-charcoal"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Anasayfa
            </Link>
            <div>
              <div className="text-sm font-semibold tracking-[0.12em]">EBATLAMA SİPARİŞ FORMU</div>
              <div className="font-mono text-[10px] tracking-widest text-oak">
                MEŞE AHŞAP TASARIM — FASON İŞLEME MERKEZİ
              </div>
            </div>
          </div>

          <Link
            href="/ebatlama/sorgula"
            className="inline-flex items-center gap-1.5 border border-charcoal bg-charcoal px-4 py-2.5 font-mono text-xs text-alabaster hover:bg-oakDark hover:border-oakDark"
          >
            <Search className="h-3.5 w-3.5" /> Form Sorgula
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {createdFormNo ? (
          <div className="border border-oak bg-stoneBg p-10 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-oak" />
            <h1 className="mt-4 text-2xl font-light">Ebatlama Siparişiniz Alındı</h1>
            <p className="mt-2 text-sm text-warmGray">
              Siparişinizin durumunu aşağıdaki form numarası ile istediğiniz zaman sorgulayabilirsiniz:
            </p>
            <div className="mx-auto mt-5 inline-block border border-charcoal bg-alabaster px-6 py-3 font-mono text-xl font-semibold tracking-wider text-charcoal">
              {createdFormNo}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => router.push(`/ebatlama/sorgula?formNo=${encodeURIComponent(createdFormNo)}`)}
                className="bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-widest text-alabaster hover:bg-oakDark"
              >
                Sipariş Durumunu Sorgula
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreatedFormNo(null);
                  setForm({ firma: '', telefon: '', yetkili: '', adres: '', notlar: '', rows: [] });
                }}
                className="border border-hairline bg-alabaster px-6 py-3 text-xs font-semibold uppercase tracking-widest text-charcoal hover:border-charcoal"
              >
                Yeni Form Oluştur
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {errors.length > 0 && (
              <div className="border border-red-300 bg-red-50 p-4 text-sm text-red-800">
                {errors.map((e, i) => (
                  <div key={i}>• {e}</div>
                ))}
              </div>
            )}

            {/* 1. Firma Bilgileri */}
            <section className="border border-hairline bg-alabaster p-7">
              <div className="border-b border-hairline pb-4">
                <span className="font-mono text-[11px] uppercase tracking-widest text-oak">
                  01 / FİRMA BİLGİLERİ
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-widest text-warmGray">
                    Firma Adı *
                  </label>
                  <input
                    required
                    value={form.firma}
                    onChange={(e) => setForm({ ...form, firma: e.target.value })}
                    placeholder="Örn: ABC Mobilya Ltd. Şti."
                    className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm outline-none focus:border-charcoal"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-widest text-warmGray">
                    Telefon *
                  </label>
                  <input
                    required
                    value={form.telefon}
                    onChange={(e) => setForm({ ...form, telefon: e.target.value })}
                    placeholder="0532 123 45 67"
                    className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm outline-none focus:border-charcoal"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-widest text-warmGray">
                    Yetkili Ad Soyad *
                  </label>
                  <input
                    required
                    value={form.yetkili}
                    onChange={(e) => setForm({ ...form, yetkili: e.target.value })}
                    placeholder="Ad Soyad"
                    className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm outline-none focus:border-charcoal"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-widest text-warmGray">
                    Adres
                  </label>
                  <input
                    value={form.adres}
                    onChange={(e) => setForm({ ...form, adres: e.target.value })}
                    placeholder="Firma / şantiye adresi (opsiyonel)"
                    className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm outline-none focus:border-charcoal"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="block font-mono text-[11px] uppercase tracking-widest text-warmGray">
                  Notlar
                </label>
                <textarea
                  rows={2}
                  value={form.notlar}
                  onChange={(e) => setForm({ ...form, notlar: e.target.value })}
                  placeholder="Ek bilgi veya teslimat notu (opsiyonel)"
                  className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm outline-none focus:border-charcoal"
                />
              </div>
            </section>

            {/* 2. Ebat Kayıtları */}
            <section className="border border-hairline bg-alabaster p-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-oak">
                    02 / EBAT KAYITLARI
                  </span>
                  <span className="ml-3 font-mono text-xs text-warmGray">
                    ({form.rows.length} / {MAX_ROWS} satır)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={openNewRowModal}
                  disabled={form.rows.length >= MAX_ROWS}
                  className="inline-flex items-center gap-1.5 bg-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-alabaster hover:bg-oakDark disabled:opacity-50"
                >
                  <Plus className="h-4 w-4" /> Satır Ekle
                </button>
              </div>

              {rowsByMalzeme.length === 0 ? (
                <div className="mt-6 border border-dashed border-hairline bg-stoneBg/50 p-8 text-center text-sm text-warmGray">
                  &ldquo;+ Satır Ekle&rdquo; butonuna basarak ölçü ve PVC kenar bilgilerinizi ekleyin.
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  {rowsByMalzeme.map(([malzeme, groupedRows]) => {
                    const pvcText =
                      Array.from(new Set(groupedRows.map((r) => r.pvc).filter(Boolean))).join(' • ') ||
                      '—';
                    return (
                      <details
                        key={malzeme}
                        open
                        className="border border-hairline bg-alabaster"
                      >
                        <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-4 border-b border-hairline bg-stoneBg px-5 py-3 text-xs">
                          <div className="flex flex-wrap gap-6">
                            <span>
                              <strong className="font-mono text-oak">MALZEME:</strong> {malzeme}
                            </span>
                            <span>
                              <strong className="font-mono text-oak">PVC:</strong> {pvcText}
                            </span>
                            <span>
                              <strong className="font-mono text-oak">SATIR:</strong> {groupedRows.length}
                            </span>
                          </div>
                        </summary>

                        <EbatTable
                          rows={groupedRows}
                          onRowClick={(idx) => openEditRowModal(groupedRows[idx].__sourceIndex)}
                          renderActions={(idx) => (
                            <button
                              type="button"
                              onClick={() => deleteRow(groupedRows[idx].__sourceIndex)}
                              className="p-1 text-warmGray hover:text-red-700"
                              title="Satırı sil"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        />
                      </details>
                    );
                  })}
                </div>
              )}
            </section>

            <div className="flex justify-end gap-3">
              <Link
                href="/"
                className="border border-hairline px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-warmGray hover:border-charcoal hover:text-charcoal"
              >
                İptal
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="bg-charcoal px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-alabaster hover:bg-oakDark disabled:opacity-60"
              >
                {submitting ? 'Kaydediliyor...' : 'Formu Kaydet'}
              </button>
            </div>
          </form>
        )}
      </main>

      {/* Satır Ekleme / Düzenleme Modalı */}
      {showRowModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-xs"
          onClick={closeRowModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-hairline bg-alabaster p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <h3 className="text-lg font-medium">
                {editingIndex === null ? 'Yeni Ebat Satırı Ekle' : 'Satırı Düzenle'}
              </h3>
              <button
                type="button"
                onClick={closeRowModal}
                className="border border-hairline p-1.5 text-warmGray hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs text-warmGray">
              Tüm ölçüler milimetre (mm) cinsinden ve sadece rakam olarak girilir.
            </p>

            {rowErrors.length > 0 && (
              <div className="mt-4 border border-red-300 bg-red-50 p-3 text-xs text-red-800">
                {rowErrors.map((e, i) => (
                  <div key={i}>• {e}</div>
                ))}
              </div>
            )}

            {/* 1. Malzeme ve PVC */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-warmGray">
                  Malzeme Cinsi *
                </label>
                <select
                  value={rowDraft.malzeme}
                  disabled={isPopupLocked}
                  onChange={(e) => setRowDraft({ ...rowDraft, malzeme: e.target.value })}
                  className="mt-1.5 w-full border border-hairline bg-stoneBg/50 px-3 py-2.5 text-sm disabled:opacity-60"
                >
                  <option value="">Seçiniz</option>
                  {malzemeOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-warmGray">
                  PVC Tipi *
                </label>
                <select
                  value={rowDraft.pvc}
                  disabled={isPopupLocked}
                  onChange={(e) => setRowDraft({ ...rowDraft, pvc: e.target.value })}
                  className="mt-1.5 w-full border border-hairline bg-stoneBg/50 px-3 py-2.5 text-sm disabled:opacity-60"
                >
                  <option value="">Seçiniz</option>
                  {pvcOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 2. Boy / En / Adet */}
            <div className="mt-4 grid grid-cols-3 gap-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-warmGray">
                  Boy (mm) *
                </label>
                <input
                  value={rowDraft.boy1}
                  onChange={(e) => setRowDraft({ ...rowDraft, boy1: onlyDigits(e.target.value) })}
                  placeholder="mm"
                  className="mt-1.5 w-full border border-hairline bg-stoneBg/50 px-3 py-2.5 font-mono text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-warmGray">
                  En (mm) *
                </label>
                <input
                  value={rowDraft.en1}
                  onChange={(e) => setRowDraft({ ...rowDraft, en1: onlyDigits(e.target.value) })}
                  placeholder="mm"
                  className="mt-1.5 w-full border border-hairline bg-stoneBg/50 px-3 py-2.5 font-mono text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-warmGray">
                  Adet *
                </label>
                <input
                  value={String(rowDraft.adet)}
                  onChange={(e) => setRowDraft({ ...rowDraft, adet: onlyDigits(e.target.value) })}
                  placeholder="1"
                  className="mt-1.5 w-full border border-hairline bg-stoneBg/50 px-3 py-2.5 font-mono text-sm"
                />
              </div>
            </div>

            {/* 3. PVC Kenarları */}
            <div className="mt-5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-warmGray">
                PVC Uygulanacak Kenarlar (4 Kenar Bağımsız)
              </div>
              <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {(
                  [
                    ['pvcBoy1', 'Boy 1'],
                    ['pvcBoy2', 'Boy 2'],
                    ['pvcEn1', 'En 1'],
                    ['pvcEn2', 'En 2'],
                  ] as const
                ).map(([field, label]) => (
                  <label
                    key={field}
                    className="flex cursor-pointer items-center gap-2 border border-hairline bg-stoneBg/50 px-3 py-2.5 text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={rowDraft[field]}
                      onChange={(e) => setRowDraft({ ...rowDraft, [field]: e.target.checked })}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            {editingIndex === null && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={saveRow}
                  className="bg-oak px-5 py-2 text-xs font-semibold uppercase tracking-widest text-alabaster hover:bg-oakDark"
                >
                  + Listeye Ekle
                </button>
              </div>
            )}

            {/* 4. Önizleme */}
            {popupPreviewRows.length > 0 && (
              <div className="mt-6 border border-hairline">
                <div className="border-b border-hairline bg-stoneBg px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-warmGray">
                  Eklenecek Satır Önizleme ({popupPreviewRows.length})
                </div>
                <EbatTable rows={popupPreviewRows} />
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3 border-t border-hairline pt-4">
              <button
                type="button"
                onClick={closeRowModal}
                className="border border-hairline px-5 py-2.5 text-xs text-warmGray hover:text-charcoal"
              >
                İptal
              </button>
              {editingIndex === null ? (
                <button
                  type="button"
                  onClick={transferModalRowsToMainTable}
                  className="bg-charcoal px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-alabaster hover:bg-oakDark"
                >
                  Satırları Ana Tabloya Aktar
                </button>
              ) : (
                <button
                  type="button"
                  onClick={saveRow}
                  className="bg-charcoal px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-alabaster hover:bg-oakDark"
                >
                  Güncelle
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
