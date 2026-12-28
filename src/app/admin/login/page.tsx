'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Lock } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@meseahsaptasarim.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        router.push('/admin');
        router.refresh();
      } else {
        setError(json.message || 'Giriş başarısız.');
      }
    } catch {
      setError('Sunucuya bağlanılamadı.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-stoneBg px-6">
      <div className="w-full max-w-md border border-hairline bg-alabaster p-8 sm:p-10">
        <div className="flex items-center gap-3 border-b border-hairline pb-6">
          <div className="flex h-10 w-10 items-center justify-center bg-charcoal font-serif text-xl italic text-alabaster">
            M
          </div>
          <div>
            <div className="text-sm font-semibold tracking-[0.14em] text-charcoal">
              MEŞE AHŞAP TASARIM
            </div>
            <div className="font-mono text-[10px] tracking-[0.16em] text-warmGray">
              YÖNETİM PANELİ (CMS)
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-widest text-warmGray">
              E-posta
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm outline-none focus:border-charcoal"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-widest text-warmGray">
              Şifre
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-2 w-full border border-hairline bg-stoneBg/50 px-4 py-3 text-sm outline-none focus:border-charcoal"
            />
          </div>

          {error && (
            <div className="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-alabaster transition hover:bg-oakDark disabled:opacity-60"
          >
            <Lock className="h-3.5 w-3.5" />
            {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <div className="mt-6 border-t border-hairline pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-warmGray hover:text-charcoal"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Siteye Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
