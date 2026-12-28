import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import {
  EbatlamaSetting,
  EBATLAMA_SETTING_DEFAULTS,
  getSettingValues,
} from '@/models/ebatlama';

const SLUG_MAP: Record<string, { key: 'pvc_tipleri' | 'malzeme_tipleri'; label: string }> = {
  'pvc-tipleri': { key: 'pvc_tipleri', label: 'PVC tipi' },
  'malzeme-tipleri': { key: 'malzeme_tipleri', label: 'Malzeme tipi' },
};

function cleanName(v: unknown) {
  return String(v == null ? '' : v).trim().replace(/\s+/g, ' ');
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const cfg = SLUG_MAP[slug];
  if (!cfg) {
    return NextResponse.json({ error: 'Geçersiz ayar anahtarı' }, { status: 404 });
  }

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({
      key: cfg.key,
      values: EBATLAMA_SETTING_DEFAULTS[cfg.key],
      demoMode: true,
    });
  }

  const values = await getSettingValues(cfg.key);
  return NextResponse.json({ key: cfg.key, values });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });

  const { slug } = await context.params;
  const cfg = SLUG_MAP[slug];
  if (!cfg) return NextResponse.json({ error: 'Geçersiz ayar anahtarı' }, { status: 404 });

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({ error: 'MONGODB_URI tanımlı değil' }, { status: 503 });
  }

  const body = await req.json();
  const ad = cleanName(body?.ad);
  if (!ad) return NextResponse.json({ error: `${cfg.label} adı zorunlu` }, { status: 400 });
  if (ad.length > 50) {
    return NextResponse.json({ error: `${cfg.label} adı en fazla 50 karakter olabilir` }, { status: 400 });
  }

  await getSettingValues(cfg.key);
  const doc = await EbatlamaSetting.findOne({ key: cfg.key });
  if (doc.values.some((v: string) => v.toLowerCase() === ad.toLowerCase())) {
    return NextResponse.json({ error: `Bu ${cfg.label.toLowerCase()} zaten mevcut` }, { status: 409 });
  }

  doc.values.push(ad);
  await doc.save();
  return NextResponse.json({ message: `${cfg.label} eklendi`, values: doc.values }, { status: 201 });
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });

  const { slug } = await context.params;
  const cfg = SLUG_MAP[slug];
  if (!cfg) return NextResponse.json({ error: 'Geçersiz ayar anahtarı' }, { status: 404 });

  const conn = await connectDB();
  if (!conn) return NextResponse.json({ error: 'MONGODB_URI tanımlı değil' }, { status: 503 });

  const body = await req.json();
  const eski = cleanName(body?.eski);
  const yeni = cleanName(body?.yeni);
  if (!eski || !yeni) {
    return NextResponse.json({ error: 'Eski ve yeni ad zorunlu' }, { status: 400 });
  }

  await getSettingValues(cfg.key);
  const doc = await EbatlamaSetting.findOne({ key: cfg.key });
  const idx = doc.values.findIndex((v: string) => v === eski);
  if (idx === -1) return NextResponse.json({ error: `${cfg.label} bulunamadı` }, { status: 404 });
  if (doc.values.some((v: string, i: number) => i !== idx && v.toLowerCase() === yeni.toLowerCase())) {
    return NextResponse.json({ error: `Bu adla başka bir ${cfg.label.toLowerCase()} mevcut` }, { status: 409 });
  }

  doc.values[idx] = yeni;
  await doc.save();
  return NextResponse.json({ message: `${cfg.label} güncellendi`, values: doc.values });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 });

  const { slug } = await context.params;
  const cfg = SLUG_MAP[slug];
  if (!cfg) return NextResponse.json({ error: 'Geçersiz ayar anahtarı' }, { status: 404 });

  const conn = await connectDB();
  if (!conn) return NextResponse.json({ error: 'MONGODB_URI tanımlı değil' }, { status: 503 });

  const ad = cleanName(req.nextUrl.searchParams.get('ad'));
  if (!ad) return NextResponse.json({ error: 'Silinecek ad belirtilmedi' }, { status: 400 });

  await getSettingValues(cfg.key);
  const doc = await EbatlamaSetting.findOne({ key: cfg.key });
  const before = doc.values.length;
  doc.values = doc.values.filter((v: string) => v !== ad);
  if (doc.values.length === before) {
    return NextResponse.json({ error: `${cfg.label} bulunamadı` }, { status: 404 });
  }
  await doc.save();
  return NextResponse.json({ message: `${cfg.label} silindi`, values: doc.values });
}
