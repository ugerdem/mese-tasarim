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
} from '@/lib/schemas';
import {
  DEFAULT_SERVICES,
  DEFAULT_MATERIALS,
  DEFAULT_PROJECTS,
  DEFAULT_PROCESS_STEPS,
} from '@/lib/default-data';

const RESOURCE_MAP = {
  services: { model: Service, schema: serviceSchema, fallback: DEFAULT_SERVICES, sort: { order: 1 } },
  materials: { model: Material, schema: materialSchema, fallback: DEFAULT_MATERIALS, sort: { order: 1 } },
  projects: { model: Project, schema: projectSchema, fallback: DEFAULT_PROJECTS, sort: { order: 1 } },
  process: { model: ProcessStep, schema: processStepSchema, fallback: DEFAULT_PROCESS_STEPS, sort: { order: 1 } },
  quotes: { model: QuoteRequest, schema: null, fallback: [], sort: { createdAt: -1 } },
} as const;

type ResourceKey = keyof typeof RESOURCE_MAP;

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }

  const { resource } = await context.params;
  if (!(resource in RESOURCE_MAP)) {
    return NextResponse.json({ success: false, message: 'Geçersiz kaynak.' }, { status: 404 });
  }

  const cfg = RESOURCE_MAP[resource as ResourceKey];
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({
      success: true,
      demoMode: true,
      data: cfg.fallback.map((item, idx) => ({ ...item, _id: `demo-${resource}-${idx}` })),
    });
  }

  const items = await cfg.model.find().sort(cfg.sort).lean();
  return NextResponse.json({ success: true, data: items });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }

  const { resource } = await context.params;
  if (!(resource in RESOURCE_MAP) || resource === 'quotes') {
    return NextResponse.json({ success: false, message: 'Geçersiz kaynak.' }, { status: 404 });
  }

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { success: false, message: 'Kayıt eklemek için MONGODB_URI tanımlanmalıdır.' },
      { status: 503 }
    );
  }

  const cfg = RESOURCE_MAP[resource as Exclude<ResourceKey, 'quotes'>];
  const body = await req.json();
  const parsed = cfg.schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: 'Doğrulama hatası', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const created = await cfg.model.create(parsed.data);
  revalidateTag('home');
  return NextResponse.json({ success: true, data: created }, { status: 201 });
}
