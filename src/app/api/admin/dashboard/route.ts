import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { Service, Material, Project, QuoteRequest } from '@/models';
import { DEFAULT_SERVICES, DEFAULT_MATERIALS, DEFAULT_PROJECTS } from '@/lib/default-data';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Yetkisiz erişim.' }, { status: 401 });
  }

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({
      success: true,
      demoMode: true,
      stats: {
        newQuotes: 0,
        totalQuotes: 0,
        services: DEFAULT_SERVICES.length,
        materials: DEFAULT_MATERIALS.length,
        projects: DEFAULT_PROJECTS.length,
      },
      recentQuotes: [],
    });
  }

  const [newQuotes, totalQuotes, services, materials, projects, recentQuotes] = await Promise.all([
    QuoteRequest.countDocuments({ status: 'new' }),
    QuoteRequest.countDocuments(),
    Service.countDocuments({ isActive: true }),
    Material.countDocuments({ isActive: true }),
    Project.countDocuments({ isActive: true }),
    QuoteRequest.find().sort({ createdAt: -1 }).limit(8).lean(),
  ]);

  return NextResponse.json({
    success: true,
    demoMode: false,
    stats: { newQuotes, totalQuotes, services, materials, projects },
    recentQuotes,
  });
}
