import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { EbatlamaForm } from '@/models/ebatlama';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ formNo: string }> }
) {
  const { formNo } = await context.params;
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: 'Veritabanı bağlı değil (MONGODB_URI tanımlanmalıdır).' },
      { status: 503 }
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const form = (await EbatlamaForm.findOne({ formNo: formNo.trim().toUpperCase() }).lean()) as any;
  if (!form) {
    return NextResponse.json({ error: 'Form bulunamadı' }, { status: 404 });
  }

  return NextResponse.json({
    formNo: form.formNo,
    firma: form.firma,
    yetkili: form.yetkili,
    telefon: form.telefon,
    durum: form.durum,
    formTarihi: form.formTarihi,
    durumGecmisi: form.durumGecmisi || [],
    createdAt: form.createdAt,
  });
}
