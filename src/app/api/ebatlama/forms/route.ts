import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import {
  EbatlamaForm,
  generateFormNo,
  getSettingValues,
} from '@/models/ebatlama';

const MAX_ROWS = 44;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });
  }

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({ demoMode: true, data: [] });
  }

  const list = await EbatlamaForm.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ demoMode: false, data: list });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firma, telefon, yetkili, adres, pvcSecim, rows, notlar, formTarihi } = body || {};

    if (!firma?.trim() || !telefon?.trim() || !yetkili?.trim()) {
      return NextResponse.json({ error: 'Firma, telefon ve yetkili zorunlu' }, { status: 400 });
    }

    const incomingRows = Array.isArray(rows) ? rows : [];
    if (incomingRows.length > MAX_ROWS) {
      return NextResponse.json(
        { error: `En fazla ${MAX_ROWS} satır girilebilir` },
        { status: 400 }
      );
    }

    const fullRows = Array.from({ length: MAX_ROWS }, (_, i) => {
      const r = incomingRows[i] || {};
      return {
        malzeme: r.malzeme || '',
        pvc: r.pvc || '',
        boy1: r.boy1 != null ? String(r.boy1) : '',
        en1: r.en1 != null ? String(r.en1) : '',
        adet: Number(r.adet) || 0,
        boy2: r.boy2 != null ? String(r.boy2) : '',
        en2: r.en2 != null ? String(r.en2) : '',
        pvcBoy1: r.pvcBoy1 === true,
        pvcBoy2: r.pvcBoy2 === true,
        pvcEn1: r.pvcEn1 === true,
        pvcEn2: r.pvcEn2 === true,
      };
    });

    const negativeIdx = fullRows.findIndex((r) => r.adet < 0);
    if (negativeIdx !== -1) {
      return NextResponse.json(
        { error: `${negativeIdx + 1}. satırda adet negatif olamaz` },
        { status: 400 }
      );
    }

    const conn = await connectDB();
    if (!conn) {
      const demoNo = `MT-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-0001`;
      return NextResponse.json(
        {
          message: 'Form önizleme modunda oluşturuldu (MONGODB_URI eklenince kaydedilir).',
          formNo: demoNo,
          id: 'demo-form',
          demoMode: true,
        },
        { status: 201 }
      );
    }

    const pvcSet = new Set(await getSettingValues('pvc_tipleri'));
    const malzemeSet = new Set(await getSettingValues('malzeme_tipleri'));

    const invalidPvc = (Array.isArray(pvcSecim) ? pvcSecim : []).filter((v) => !pvcSet.has(v));
    if (invalidPvc.length > 0) {
      return NextResponse.json({ error: `Geçersiz PVC tipi: ${invalidPvc.join(', ')}` }, { status: 400 });
    }

    const invalidRowPvc = [...new Set(fullRows.map((r) => r.pvc).filter((v) => v && !pvcSet.has(v)))];
    if (invalidRowPvc.length > 0) {
      return NextResponse.json({ error: `Geçersiz satır PVC tipi: ${invalidRowPvc.join(', ')}` }, { status: 400 });
    }

    const invalidRowMalzeme = [
      ...new Set(fullRows.map((r) => r.malzeme).filter((v) => v && !malzemeSet.has(v))),
    ];
    if (invalidRowMalzeme.length > 0) {
      return NextResponse.json(
        { error: `Geçersiz satır malzeme tipi: ${invalidRowMalzeme.join(', ')}` },
        { status: 400 }
      );
    }

    const formNo = await generateFormNo();
    const form = await EbatlamaForm.create({
      formNo,
      firma: firma.trim(),
      telefon: telefon.trim(),
      yetkili: yetkili.trim(),
      adres: (adres || '').trim(),
      pvcSecim: Array.isArray(pvcSecim) ? pvcSecim : [],
      rows: fullRows,
      notlar: notlar || '',
      formTarihi: formTarihi ? new Date(formTarihi) : new Date(),
      durum: 'ilk_girildi',
      durumGecmisi: [
        {
          durum: 'ilk_girildi',
          tarih: new Date(),
          aciklama: 'Form oluşturuldu',
        },
      ],
    });

    return NextResponse.json(
      { message: 'Form oluşturuldu', formNo: form.formNo, id: String(form._id) },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/ebatlama/forms]', err);
    return NextResponse.json({ error: 'Form oluşturulurken hata oluştu' }, { status: 500 });
  }
}
