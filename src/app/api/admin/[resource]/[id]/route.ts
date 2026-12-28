import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { getAdminSession } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { Service, Material, Project, ProcessStep, QuoteRequest } from '@/models';
import {
  serviceSchema,
  materialSchema,
  projectSchema,
  processStepSchema,
  quoteStatusSchema,
} from '@/lib/schemas';

const RESOURCE_MAP = {
  services: { model: Service, schema: serviceSchema },
  materials: { model: Material, schema: materialSchema },
  projects: { model: Project, schema: projectSchema },
  process: { model: ProcessStep, schema: processStepSchema },
  quotes: { model: QuoteRequest, schema: quoteStatusSchema },
} as const;

type ResourceKey = keyof typeof RESOURCE_MAP;

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }

  const { resource, id } = await context.params;
  if (!(resource in RESOURCE_MAP)) {
    return NextResponse.json({ success: false, message: 'Geçersiz kaynak.' }, { status: 404 });
  }

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { success: false, message: 'Güncelleme için MONGODB_URI tanımlanmalıdır.' },
      { status: 503 }
    );
  }

  const cfg = RESOURCE_MAP[resource as ResourceKey];
  const body = await req.json();
  const parsed = cfg.schema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: 'Doğrulama hatası', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const updated = await cfg.model.findByIdAndUpdate(id, parsed.data, { new: true }).lean();
  if (!updated) {
    return NextResponse.json({ success: false, message: 'Kayıt bulunamadı.' }, { status: 404 });
  }

  if (resource !== 'quotes') {
    revalidateTag('home');
  }
  return NextResponse.json({ success: true, data: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }

  const { resource, id } = await context.params;
  if (!(resource in RESOURCE_MAP)) {
    return NextResponse.json({ success: false, message: 'Geçersiz kaynak.' }, { status: 404 });
  }

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { success: false, message: 'Silme işlemi için MONGODB_URI tanımlanmalıdır.' },
      { status: 503 }
    );
  }

  const cfg = RESOURCE_MAP[resource as ResourceKey];
  const deleted = await cfg.model.findByIdAndDelete(id);
  if (!deleted) {
    return NextResponse.json({ success: false, message: 'Kayıt bulunamadı.' }, { status: 404 });
  }

  if (resource !== 'quotes') {
    revalidateTag('home');
  }
  return NextResponse.json({ success: true });
}
