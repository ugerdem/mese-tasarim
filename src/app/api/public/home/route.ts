import { NextResponse } from 'next/server';
import { getHomeData } from '@/lib/data';

export async function GET() {
  const data = await getHomeData();
  return NextResponse.json({ success: true, data });
}
