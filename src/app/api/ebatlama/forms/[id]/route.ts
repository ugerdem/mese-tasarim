import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { EbatlamaForm } from '@/models/ebatlama';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });

  const conn = await connectDB();
  if (!conn) return NextResponse.json({ error: 'MONGODB_URI tanımlı değil' }, { status: 503 });

  const { id } = await context.params;
  const form = await EbatlamaForm.findById(id).lean();
  if (!form) return NextResponse.json({ error: 'Form bulunamadı' }, { status: 404 });
  return NextResponse.json(form);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });

  const conn = await connectDB();
  if (!conn) return NextResponse.json({ error: 'MONGODB_URI tanımlı değil' }, { status: 503 });

  const { id } = await context.params;
  const { durum, aciklama } = await req.json();
  if (!['ilk_girildi', 'isleme_alindi', 'tamamlandi'].includes(durum)) {
    return NextResponse.json({ error: 'Geçersiz durum' }, { status: 400 });
  }

  const form = await EbatlamaForm.findById(id);
  if (!form) return NextResponse.json({ error: 'Form bulunamadı' }, { status: 404 });

  form.durum = durum;
  form.durumGecmisi.push({ durum, tarih: new Date(), aciklama: aciklama || '' });
  await form.save();

  return NextResponse.json({ message: 'Durum güncellendi', form });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });

  const conn = await connectDB();
  if (!conn) return NextResponse.json({ error: 'MONGODB_URI tanımlı değil' }, { status: 503 });

  const { id } = await context.params;
  const deleted = await EbatlamaForm.findByIdAndDelete(id);
  if (!deleted) return NextResponse.json({ error: 'Form bulunamadı' }, { status: 404 });
  return NextResponse.json({ message: 'Form silindi' });
}
