import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';

export async function GET() {
  try {
    const conn = await connectDB();
    return NextResponse.json({
      status: 'ok',
      db: conn ? 'connected' : 'fallback_mode',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      { status: 'error', db: 'disconnected', message: (err as Error).message },
      { status: 500 }
    );
  }
}
