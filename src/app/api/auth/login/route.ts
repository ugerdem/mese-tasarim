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

    const conn = await connectDB();
    if (!conn) {
      // Demo / DB bağlı değilken env bilgisiyle giriş desteği
      const fallbackEmail = (process.env.ADMIN_EMAIL || 'admin@meseahsaptasarim.com').toLowerCase();
      const fallbackPass = process.env.ADMIN_PASSWORD || 'MeseAdmin2026!';
      if (email === fallbackEmail && password === fallbackPass) {
        const token = await signAdminToken({
          userId: 'demo-admin',
          email: fallbackEmail,
          name: 'Yönetici (Önizleme)',
          role: 'superadmin',
          tokenVersion: 1,
        });
        await setAdminCookie(token);
        return NextResponse.json({
          success: true,
          user: { name: 'Yönetici (Önizleme)', email: fallbackEmail, role: 'superadmin' },
        });
      }
      return NextResponse.json({ success: false, message: 'E-posta veya şifre hatalı.' }, { status: 401 });
    }

    const user = await User.findOne({ email });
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
    return NextResponse.json({ success: false, message: 'Giriş sırasında hata oluştu.' }, { status: 500 });
  }
}
