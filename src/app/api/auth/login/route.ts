import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import { User } from '@/models';
import { loginSchema } from '@/lib/schemas';
import { signAdminToken, setAdminCookie } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: 'Geçersiz e-posta veya şifre formatı.' },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const password = parsed.data.password;
    const defaultEmail = (process.env.ADMIN_EMAIL || 'admin@meseahsaptasarim.com').toLowerCase();
    const defaultPass = process.env.ADMIN_PASSWORD || 'MeseAdmin2026!';

    let conn = null;
    try {
      conn = await connectDB();
    } catch (dbErr) {
      console.error('[POST /api/auth/login] DB connection error:', dbErr);
      return NextResponse.json(
        {
          success: false,
          message:
            'Veritabanına bağlanılamadı. MongoDB Atlas IP Whitelist (0.0.0.0/0) ve MONGODB_URI ayarını kontrol edin.',
          detail: (dbErr as Error).message,
        },
        { status: 503 }
      );
    }

    if (!conn) {
      if (email === defaultEmail && password === defaultPass) {
        const token = await signAdminToken({
          userId: 'demo-admin',
          email: defaultEmail,
          name: 'Yönetici (Önizleme)',
          role: 'superadmin',
          tokenVersion: 1,
        });
        await setAdminCookie(token);
        return NextResponse.json({
          success: true,
          user: { name: 'Yönetici (Önizleme)', email: defaultEmail, role: 'superadmin' },
        });
      }
      return NextResponse.json({ success: false, message: 'E-posta veya şifre hatalı.' }, { status: 401 });
    }

    let user = await User.findOne({ email });

    // Hiç kullanıcı yoksa ve varsayılan admin bilgileriyle giriş yapılıyorsa otomatik oluştur
    if (!user && email === defaultEmail && password === defaultPass) {
      const totalUsers = await User.countDocuments();
      if (totalUsers === 0) {
        const passwordHash = await bcrypt.hash(defaultPass, 12);
        user = await User.create({
          name: 'Yönetici',
          email: defaultEmail,
          passwordHash,
          role: 'superadmin',
          tokenVersion: 1,
        });
      }
    }

    if (!user) {
      return NextResponse.json({ success: false, message: 'E-posta veya şifre hatalı.' }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ success: false, message: 'E-posta veya şifre hatalı.' }, { status: 401 });
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = await signAdminToken({
      userId: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
      tokenVersion: user.tokenVersion || 1,
    });
    await setAdminCookie(token);

    return NextResponse.json({
      success: true,
      user: { name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error('[POST /api/auth/login]', err);
    return NextResponse.json(
      { success: false, message: 'Giriş sırasında hata oluştu.', detail: (err as Error).message },
      { status: 500 }
    );
  }
}
