import { useState, FormEvent } from 'react';
import { Lock, Mail, Eye, EyeOff, Loader2 } from 'lucide-react';
import { AdminInfo } from './AdminApp';
import { Language } from '../../types';
import { t } from '../../lib/adminTranslations';

interface Props {
  onSuccess: (token: string, refresh: string, info: AdminInfo) => void;
  lang: Language;
  setLang: (l: Language) => void;
}

export default function AdminLogin({ onSuccess, lang, setLang }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? t(lang, 'login.defaultError'));
        return;
      }
      onSuccess(data.accessToken, data.refreshToken, data.admin);
    } catch {
      setError(t(lang, 'login.networkError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">

        {/* Language toggle */}
        <div className="flex justify-center mb-6">
          <div className="relative flex items-center bg-white/5 border border-white/10 rounded-full p-0.5" role="group" aria-label="Language">
            <div
              className={`absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] bg-brand-orange rounded-full transition-transform duration-300 ease-out ${
                lang === 'tr' ? 'translate-x-full' : 'translate-x-0'
              }`}
              aria-hidden="true"
            />
            {(['en', 'tr'] as Language[]).map(l => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`relative z-10 w-9 py-1 text-[10px] font-bold uppercase rounded-full transition-colors duration-300 ${
                  lang === l ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-navy-900 border border-white/10 rounded-2xl mb-5 shadow-xl">
            <Lock className="w-6 h-6 text-brand-orange" />
          </div>
          <h1 className="text-2xl font-display font-bold text-white tracking-tight">{t(lang, 'login.title')}</h1>
          <p className="text-sm text-slate-400 mt-1.5">{t(lang, 'login.subtitle')}</p>
        </div>

        {/* Card */}
        <div className="bg-navy-900 border border-white/10 rounded-2xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3 flex items-start gap-2">
                <span className="shrink-0 mt-0.5">⚠</span>
                {error}
              </div>
            )}

            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {t(lang, 'login.email')}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@bambuexport.com.tr"
                  className="w-full pl-9 pr-3 py-2.5 bg-navy-800 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {t(lang, 'login.password')}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2.5 bg-navy-800 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-brand-orange hover:bg-brand-orange-hover disabled:opacity-60 text-white font-bold rounded-lg text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/20 mt-2"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" />{t(lang, 'login.signingIn')}</>
              ) : (
                t(lang, 'login.signIn')
              )}
            </button>

          </form>
        </div>

        {/* Back to site */}
        <p className="text-center text-xs text-slate-600 mt-6">
          <a href="/" className="hover:text-brand-orange underline underline-offset-2 transition-colors">
            {t(lang, 'login.back')}
          </a>
        </p>

      </div>
    </div>
  );
}
