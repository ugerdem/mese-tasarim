'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, Search } from 'lucide-react';
import { EBATLAMA_STATUS_LABEL, formatDateTimeTR } from '@/lib/ebatlama-utils';

interface QueryResult {
  formNo: string;
  firma: string;
  yetkili: string;
  telefon: string;
  durum: string;
  createdAt: string;
  durumGecmisi: Array<{ durum: string; tarih: string; aciklama?: string }>;
}

function QueryContent() {
  const searchParams = useSearchParams();
  const [formNo, setFormNo] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const autoDone = useRef(false);

  async function runQuery(value: string) {
    const trimmed = value.trim().toUpperCase();
    if (!trimmed) return;
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/ebatlama/forms/query/${encodeURIComponent(trimmed)}`);
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Form bulunamadı');
        return;
      }
      setResult(json);
    } catch {
      setError('Sorgu sırasında bağlantı hatası oluştu');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const initial = (searchParams.get('formNo') || '').trim();
    if (!initial || autoDone.current) return;
    autoDone.current = true;
    setFormNo(initial.toUpperCase());
    runQuery(initial);
  }, [searchParams]);

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <div className="border border-hairline bg-alabaster p-8">
        <div className="font-mono text-[11px] uppercase tracking-widest text-oak">
          SİPARİŞ TAKİP
        </div>
        <h1 className="mt-2 text-2xl font-light">Ebatlama Formu Sorgula</h1>
        <p className="mt-2 text-sm text-warmGray">
          Form oluştururken aldığınız Form No (örn. <code className="font-mono">MT-20261228-0001</code>) ile
          siparişinizin güncel durumunu takip edin.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runQuery(formNo);
          }}
          className="mt-6 flex gap-3"
        >
          <input
            value={formNo}
            onChange={(e) => setFormNo(e.target.value.toUpperCase())}
            placeholder="MT-20261228-0001"
            className="flex-1 border border-hairline bg-stoneBg/50 px-4 py-3 font-mono text-sm outline-none focus:border-charcoal"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-widest text-alabaster hover:bg-oakDark disabled:opacity-60"
          >
            <Search className="h-4 w-4" /> {loading ? 'Aranıyor...' : 'Sorgula'}
          </button>
        </form>

        {error && (
          <div className="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8 border border-hairline bg-stoneBg p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
              <span className="font-mono text-lg font-semibold text-charcoal">{result.formNo}</span>
              <span className="border border-oak bg-alabaster px-3 py-1 font-mono text-xs text-oak">
                {EBATLAMA_STATUS_LABEL[result.durum] || result.durum}
              </span>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase text-warmGray">Firma</dt>
                <dd className="mt-0.5 font-medium">{result.firma}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-warmGray">Yetkili</dt>
                <dd className="mt-0.5">{result.yetkili}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-warmGray">Telefon</dt>
                <dd className="mt-0.5">{result.telefon}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-warmGray">Giriş Tarihi</dt>
                <dd className="mt-0.5 font-mono text-xs">{formatDateTimeTR(result.createdAt)}</dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-hairline pt-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-warmGray">
                Durum Geçmişi
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                {(result.durumGecmisi || []).map((d, i) => (
                  <li key={i} className="flex items-center justify-between border-b border-hairline/60 pb-1.5 last:border-b-0">
                    <span className="font-medium text-charcoal">
                      {EBATLAMA_STATUS_LABEL[d.durum] || d.durum}
                    </span>
                    <span className="font-mono text-warmGray">{formatDateTimeTR(d.tarih)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function EbatlamaQueryPage() {
  return (
    <div className="min-h-screen bg-alabaster text-charcoal">
      <header className="border-b border-hairline bg-alabaster">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <Link
            href="/ebatlama"
            className="inline-flex items-center gap-1.5 border border-hairline px-3 py-2 font-mono text-xs text-warmGray hover:border-charcoal hover:text-charcoal"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Ebatlama Formu
          </Link>
          <Link href="/" className="font-mono text-xs text-warmGray hover:text-charcoal">
            MEŞE AHŞAP TASARIM
          </Link>
        </div>
      </header>
      <Suspense fallback={<div className="p-12 text-center font-mono text-xs text-warmGray">Yükleniyor...</div>}>
        <QueryContent />
      </Suspense>
    </div>
  );
}
