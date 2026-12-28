import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { getAdminSession } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { SiteSettings } from '@/models';
import { DEFAULT_SITE_SETTINGS } from '@/lib/default-data';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({ success: true, demoMode: true, data: DEFAULT_SITE_SETTINGS });
  }

  const settings = await SiteSettings.findOne().lean();
  return NextResponse.json({ success: true, data: settings || DEFAULT_SITE_SETTINGS });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { success: false, message: 'Değişiklik kaydetmek için MONGODB_URI tanımlanmalıdır.' },
      { status: 503 }
    );
  }

  const body = await req.json();
  const { _id: _ignoreId, createdAt: _ignoreC, updatedAt: _ignoreU, __v: _ignoreV, ...payload } = body;

  const updated = await SiteSettings.findOneAndUpdate({}, payload, {
    new: true,
    upsert: true,
    runValidators: true,
  }).lean();

  revalidateTag('home');
  return NextResponse.json({ success: true, data: updated });
}
