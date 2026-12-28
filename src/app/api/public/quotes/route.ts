import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { QuoteRequest } from '@/models';
import { quoteRequestSchema } from '@/lib/schemas';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = quoteRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          code: 'VALIDATION_ERROR',
          message: 'Lütfen form alanlarını kontrol ediniz.',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot bot kontrolü
    if (parsed.data.website) {
      return NextResponse.json({ success: true, message: 'Talebiniz alındı.' });
    }

    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json(
        {
          success: true,
          demoMode: true,
          message: 'Talebiniz önizleme modunda alındı. MongoDB bağlandığında veritabanına kaydedilecektir.',
        },
        { status: 201 }
      );
    }

    const { website: _ignored, ...payload } = parsed.data;
    const created = await QuoteRequest.create({
      ...payload,
      serviceId: payload.serviceId && payload.serviceId.length === 24 ? payload.serviceId : undefined,
      materialId: payload.materialId && payload.materialId.length === 24 ? payload.materialId : undefined,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Sipariş / teklif talebiniz başarıyla alındı. En kısa sürede dönüş yapacağız.',
        id: created._id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/public/quotes]', err);
    return NextResponse.json(
      { success: false, code: 'SERVER_ERROR', message: 'Talep gönderilirken bir hata oluştu.' },
      { status: 500 }
    );
  }
}
