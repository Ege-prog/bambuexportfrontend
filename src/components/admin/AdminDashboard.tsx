import { useState } from 'react';
import { Inbox, Package, Layers, Compass, LogOut, ChevronRight, LayoutDashboard } from 'lucide-react';
import { AdminInfo } from './AdminApp';
import SubmissionsTab from './SubmissionsTab';
import ProductsTab from './ProductsTab';
import CategoriesTab from './CategoriesTab';
import SectorsTab from './SectorsTab';
import { ToastProvider } from './Toast';
import { Language } from '../../types';
import { t } from '../../lib/adminTranslations';

type Tab = 'submissions' | 'products' | 'categories' | 'sectors';

interface Props {
  adminInfo: AdminInfo;
  onLogout: () => void;
  lang: Language;
  setLang: (l: Language) => void;
}

const TABS: { id: Tab; key: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'submissions', key: 'nav.submissions', Icon: Inbox },
  { id: 'products',    key: 'nav.products',    Icon: Package },
  { id: 'categories',  key: 'nav.categories',  Icon: Layers },
  { id: 'sectors',     key: 'nav.sectors',     Icon: Compass },
];

export default function AdminDashboard({ adminInfo, onLogout, lang, setLang }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('submissions');

  const activeLabel = t(lang, TABS.find(tab => tab.id === activeTab)?.key ?? '');

  return (
    <ToastProvider>
    <div className="h-screen flex flex-col lg:flex-row overflow-hidden bg-navy-950">

      {/* ── Mobile top bar ──────────────────────────────────── */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-navy-950 text-white border-b border-white/8 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 bg-brand-orange rounded-lg flex items-center justify-center shrink-0 shadow-md shadow-brand-orange/30">
            <LayoutDashboard className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-display font-bold text-sm truncate">{activeLabel}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <LangSwitch value={lang} onChange={setLang} />
          <button
            onClick={onLogout}
            title={t(lang, 'dashboard.signOut')}
            className="p-2 -mr-1 text-slate-400 hover:text-white active:bg-white/10 rounded-lg transition-all"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ── Desktop sidebar ─────────────────────────────────── */}
      <aside className="hidden lg:flex w-56 bg-navy-950 text-white flex-col shrink-0 border-r border-white/5">

        {/* Logo */}
        <div className="px-4 py-4 border-b border-white/8 flex items-center gap-2.5">
          <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-brand-orange/30">
            <LayoutDashboard className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-display font-bold text-white leading-tight">Bambu Export</div>
            <div className="text-[10px] text-slate-500 leading-tight">{t(lang, 'dashboard.portal')}</div>
          </div>
        </div>

        {/* Language */}
        <div className="px-4 py-3 border-b border-white/8 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t(lang, 'dashboard.language')}</span>
          <LangSwitch value={lang} onChange={setLang} />
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {TABS.map(({ id, key, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/6'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1 text-left">{t(lang, key)}</span>
                {active && <ChevronRight className="w-3 h-3 opacity-60" />}
              </button>
            );
          })}
        </nav>

        {/* User + Logout */}
        <div className="px-4 py-4 border-t border-white/8 space-y-3">
          <div className="px-1">
            <div className="text-xs font-semibold text-white truncate">{adminInfo.fullName}</div>
            <div className="text-[10px] text-slate-500 truncate mt-0.5">{adminInfo.email}</div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-white/6 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            {t(lang, 'dashboard.signOut')}
          </button>
        </div>

      </aside>

      {/* ── Content ─────────────────────────────────────────── */}
      <main className="flex-1 overflow-hidden flex flex-col min-w-0 min-h-0">
        {activeTab === 'submissions' && <SubmissionsTab contentLang={lang} />}
        {activeTab === 'products'    && <ProductsTab contentLang={lang} />}
        {activeTab === 'categories'  && <CategoriesTab contentLang={lang} />}
        {activeTab === 'sectors'     && <SectorsTab contentLang={lang} />}
      </main>

      {/* ── Mobile bottom tab bar ───────────────────────────── */}
      <nav className="lg:hidden flex items-stretch bg-navy-950 border-t border-white/8 shrink-0 pb-[env(safe-area-inset-bottom)]">
        {TABS.map(({ id, key, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold transition-all ${
                active ? 'text-brand-orange' : 'text-slate-500 active:text-slate-300'
              }`}
            >
              <Icon className="w-5 h-5" />
              {t(lang, key)}
            </button>
          );
        })}
      </nav>

    </div>
    </ToastProvider>
  );
}

function LangSwitch({ value, onChange }: { value: Language; onChange: (l: Language) => void }) {
  return (
    <div className="relative flex items-center bg-white/5 border border-white/10 rounded-full p-0.5" role="group" aria-label="Language">
      <div
        className={`absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] bg-brand-orange rounded-full transition-transform duration-300 ease-out ${
          value === 'tr' ? 'translate-x-full' : 'translate-x-0'
        }`}
        aria-hidden="true"
      />
      {(['en', 'tr'] as Language[]).map(l => (
        <button
          key={l}
          onClick={() => onChange(l)}
          aria-pressed={value === l}
          className={`relative z-10 w-7 py-1 text-[10px] font-bold uppercase rounded-full transition-colors duration-300 ${
            value === l ? 'text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
