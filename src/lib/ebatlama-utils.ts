import * as XLSX from 'xlsx';

export interface EbatRow {
  malzeme: string;
  pvc: string;
  boy1: string;
  en1: string;
  adet: number | string;
  boy2?: string;
  en2?: string;
  pvcBoy1: boolean;
  pvcBoy2: boolean;
  pvcEn1: boolean;
  pvcEn2: boolean;
}

export interface EbatlamaFormDoc {
  _id: string;
  formNo: string;
  firma: string;
  telefon: string;
  yetkili: string;
  adres?: string;
  formTarihi?: string;
  pvcSecim?: string[];
  rows: EbatRow[];
  durum: 'ilk_girildi' | 'isleme_alindi' | 'tamamlandi';
  durumGecmisi?: Array<{ durum: string; tarih: string; aciklama?: string }>;
  notlar?: string;
  createdAt?: string;
}

export const EBATLAMA_STATUS_LABEL: Record<string, string> = {
  ilk_girildi: 'İlk Girildi',
  isleme_alindi: 'İşleme Alındı',
  tamamlandi: 'Tamamlandı',
};

export function compactRows(rows: EbatRow[]): EbatRow[] {
  return (rows || []).filter(
    (r) =>
      r.malzeme ||
      r.pvc ||
      r.boy1 ||
      r.en1 ||
      (Number(r.adet) && Number(r.adet) > 0) ||
      r.boy2 ||
      r.en2 ||
      r.pvcBoy1 ||
      r.pvcBoy2 ||
      r.pvcEn1 ||
      r.pvcEn2
  );
}

export function formatDateTR(value?: string | Date): string {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatDateTimeTR(value?: string | Date): string {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function exportFormToExcel(form: EbatlamaFormDoc) {
  const rows = form.rows || [];
  const xOnly = (flag?: boolean) => (flag ? 'X' : '');

  const headerInfo = [
    ['MEŞE TASARIM VE AHŞAP ÜRÜNLERİ SAN. TİC. LTD. ŞTİ.'],
    ['FASON İŞLEME MERKEZİ — EBATLAMA FORMU'],
    [],
    ['Form No', form.formNo],
    ['Tarih', formatDateTR(form.formTarihi || form.createdAt)],
    ['Durum', EBATLAMA_STATUS_LABEL[form.durum] || form.durum],
    ['Firma', form.firma],
    ['Telefon', form.telefon],
    ['Yetkili', form.yetkili],
    ['Adres', form.adres || ''],
    ['PVC Seçimi', (form.pvcSecim || []).join(' / ')],
    ['Notlar', form.notlar || ''],
    [],
  ];

  const tableHeader = [
    'NO',
    'Malzeme Cinsi',
    'PVC Tipi',
    'Boy (mm)',
    'En (mm)',
    'Adet',
    'Boy 1 (X)',
    'Boy 2 (X)',
    'En 1 (X)',
    'En 2 (X)',
  ];

  const tableRows = rows.map((r, i) => [
    i + 1,
    r.malzeme || '',
    r.pvc || '',
    r.boy1 || '',
    r.en1 || '',
    Number(r.adet) || 0,
    xOnly(r.pvcBoy1),
    xOnly(r.pvcBoy2),
    xOnly(r.pvcEn1),
    xOnly(r.pvcEn2),
  ]);

  const ws = XLSX.utils.aoa_to_sheet([...headerInfo, tableHeader, ...tableRows]);
  ws['!cols'] = [
    { wch: 5 },
    { wch: 24 },
    { wch: 18 },
    { wch: 10 },
    { wch: 10 },
    { wch: 7 },
    { wch: 10 },
    { wch: 10 },
    { wch: 10 },
    { wch: 10 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Form');
  const filename = `${form.formNo || 'form'}_${form.firma || ''}.xlsx`
    .replace(/\s+/g, '_')
    .replace(/[^\w.-]/g, '_');
  XLSX.writeFile(wb, filename);
}

export function exportFormRowsToExcel(
  form: EbatlamaFormDoc,
  rows: EbatRow[],
  malzemeLabel = 'malzeme'
) {
  const xOnly = (flag?: boolean) => (flag ? 'X' : '');
  const headerInfo = [
    ['MEŞE TASARIM VE AHŞAP ÜRÜNLERİ SAN. TİC. LTD. ŞTİ.'],
    ['FASON İŞLEME MERKEZİ — MALZEME BAZLI EBAT LİSTESİ'],
    [],
    ['Form No', form.formNo],
    ['Tarih', formatDateTR(form.formTarihi || form.createdAt)],
    ['Firma', form.firma],
    ['Malzeme', malzemeLabel],
    ['Satır Sayısı', rows.length],
    [],
  ];
  const tableHeader = ['NO', 'Boy (mm)', 'En (mm)', 'Adet', 'Boy 1 (X)', 'Boy 2 (X)', 'En 1 (X)', 'En 2 (X)'];
  const tableRows = rows.map((r, i) => [
    i + 1,
    r.boy1 || '',
    r.en1 || '',
    Number(r.adet) || 0,
    xOnly(r.pvcBoy1),
    xOnly(r.pvcBoy2),
    xOnly(r.pvcEn1),
    xOnly(r.pvcEn2),
  ]);

  const ws = XLSX.utils.aoa_to_sheet([...headerInfo, tableHeader, ...tableRows]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Malzeme');
  const filename = `${form.formNo || 'form'}_${malzemeLabel}.xlsx`
    .replace(/\s+/g, '_')
    .replace(/[^\w.-]/g, '_');
  XLSX.writeFile(wb, filename);
}

export function exportFormsListToExcel(forms: EbatlamaFormDoc[]) {
  const header = ['Form No', 'Firma', 'Telefon', 'Yetkili', 'Giriş Tarihi', 'Durum'];
  const rows = forms.map((f) => [
    f.formNo,
    f.firma,
    f.telefon,
    f.yetkili,
    formatDateTimeTR(f.createdAt),
    EBATLAMA_STATUS_LABEL[f.durum] || f.durum,
  ]);
  const ws = XLSX.utils.aoa_to_sheet([header, ...rows]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Formlar');
  const date = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `ebatlama_formlar_${date}.xlsx`);
}
