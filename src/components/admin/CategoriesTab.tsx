import { useState, useEffect, useCallback } from 'react';
import {
  Layers, Search, Plus, Pencil, Trash2, Loader2, ChevronLeft, ChevronRight, Image,
} from 'lucide-react';
import { adminFetch } from '../../lib/adminApi';
import { useToast } from './Toast';
import { useDebouncedValue } from '../../lib/useDebouncedValue';
import { CategoryModal, Category } from './CategoryModal';
import { Language } from '../../types';
import { t } from '../../lib/adminTranslations';

// ── Types ─────────────────────────────────────────────────────────────────────

interface CatsPage {
  categories: Category[];
  total: number;
  page: number;
  pages: number;
}

// ── Delete confirm inline component ──────────────────────────────────────────

function DeleteCell({ id, lang, isActive, onDeleted }: { id: number; lang: Language; isActive: boolean; onDeleted: () => void }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting,   setDeleting]   = useState(false);
  const { showToast } = useToast();

  const restore = async () => {
    try {
      const res = await adminFetch(`/api/admin/categories/${id}/restore`, { method: 'PATCH' });
      if (!res.ok) {
        showToast(t(lang, 'toast.categoryRestoreFailed'), 'error');
        return;
      }
      showToast(t(lang, 'toast.categoryRestored'));
      onDeleted();
    } catch {
      showToast(t(lang, 'toast.categoryRestoreNetworkError'), 'error');
    }
  };

  const doDelete = async () => {
    setDeleting(true);
    try {
      const res = await adminFetch(`/api/admin/categories/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        showToast(j.error ?? t(lang, 'toast.categoryDeleteFailed'), 'error');
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (json.hardDeleted) {
        showToast(t(lang, 'toast.categoryHardDeleted'));
      } else {
        showToast(t(lang, 'toast.categoryDeleted'), 'success', {
          action: { label: t(lang, 'common.undo'), onClick: restore },
          durationMs: 6000,
        });
      }
      onDeleted();
    } catch {
      showToast(t(lang, 'toast.categoryDeleteNetworkError'), 'error');
    } finally {
      setDeleting(false);
      setConfirming(false);
    }
  };

  if (!confirming) {
    return (
      <button
        onClick={() => setConfirming(true)}
        title={isActive ? t(lang, 'common.delete') : t(lang, 'common.deleteForever')}
        className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={doDelete}
        disabled={deleting}
        className="px-2 py-1 text-[10px] font-bold bg-red-500 text-white rounded-md hover:bg-red-600 disabled:opacity-50 transition whitespace-nowrap"
      >
        {deleting ? <Loader2 className="w-3 h-3 animate-spin" /> : (isActive ? t(lang, 'common.delete') : t(lang, 'common.deleteForever'))}
      </button>
      <button
        onClick={() => setConfirming(false)}
        className="px-2 py-1 text-[10px] font-bold bg-white/10 text-slate-300 rounded-md hover:bg-white/15 transition"
      >
        {t(lang, 'common.no')}
      </button>
    </div>
  );
}

// ── Main Tab ──────────────────────────────────────────────────────────────────

export default function CategoriesTab({ contentLang: lang }: { contentLang: Language }) {
  const [search,  setSearch]  = useState('');
  const debouncedSearch = useDebouncedValue(search);
  const [page,    setPage]    = useState(1);
  const [activeOnly, setActiveOnly] = useState(true);
  const [data,    setData]    = useState<CatsPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [modal,   setModal]   = useState<'new' | Category | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '50' });
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (activeOnly)      params.set('isActive', 'true');
      const res  = await adminFetch(`/api/admin/categories?${params}`);
      const json = await res.json();
      setData(json);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, page, activeOnly]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [debouncedSearch, activeOnly]);

  const handleSaved = () => { setModal(null); load(); };
  const handleDeleted = () => { load(); };

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* Header */}
      <div className="bg-navy-900 border-b border-white/10 px-5 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-slate-400" />
          <h1 className="font-bold text-white">{t(lang, 'categories.title')}</h1>
          {data && (
            <span className="text-xs bg-white/10 text-slate-400 px-2 py-0.5 rounded-full font-medium">
              {data.total}
            </span>
          )}
        </div>
        <button
          onClick={() => setModal('new')}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-brand-orange hover:bg-brand-orange-hover text-white text-sm font-semibold rounded-lg transition shadow-md shadow-brand-orange/20"
        >
          <Plus className="w-4 h-4" /> {t(lang, 'categories.addCategory')}
        </button>
      </div>

      {/* Filters */}
      <div className="bg-navy-900 border-b border-white/10 px-5 py-3 flex flex-wrap items-center gap-3 shrink-0">
        <div className="relative max-w-sm flex-1 min-w-40">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          <input
            type="text"
            placeholder={t(lang, 'categories.searchPlaceholder')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
          />
        </div>

        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={activeOnly}
            onChange={e => setActiveOnly(e.target.checked)}
            className="w-3.5 h-3.5 accent-emerald-600"
          />
          <span className="text-sm text-slate-300 font-medium">{t(lang, 'common.activeOnly')}</span>
        </label>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        {loading ? (
          <div className="flex items-center justify-center gap-2 h-48 text-slate-400 text-sm">
            <Loader2 className="w-4 h-4 animate-spin" /> {t(lang, 'common.loadingEllipsis')}
          </div>
        ) : !data?.categories.length ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-500">
            <Layers className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">{t(lang, 'categories.empty')}</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-white/5 border-b border-white/10 sticky top-0">
              <tr>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest w-16">{t(lang, 'categories.colImage')}</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t(lang, 'categories.colCategory')}</th>
                <th className="text-center px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest hidden md:table-cell">{t(lang, 'categories.colProducts')}</th>
                <th className="text-center px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t(lang, 'common.status')}</th>
                <th className="px-4 py-3 w-24" />
              </tr>
            </thead>
            <tbody className="bg-navy-900 divide-y divide-white/5">
              {data.categories.map(cat => (
                <tr key={cat.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3">
                    <div className="w-12 h-10 rounded-lg overflow-hidden bg-white/5 shrink-0">
                      {cat.imageUrl ? (
                        <img
                          src={cat.imageUrl}
                          alt={cat.nameEn}
                          className="w-full h-full object-cover"
                          onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Image className="w-4 h-4 text-slate-600" />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {(() => {
                      const primary = lang === 'tr' ? (cat.nameTr || cat.nameEn) : cat.nameEn;
                      const secondary = lang === 'tr' ? cat.nameEn : cat.nameTr;
                      const desc = lang === 'tr' ? (cat.shortDescTr || cat.shortDescEn) : cat.shortDescEn;
                      return (
                        <>
                          <div className="font-semibold text-white">{primary}</div>
                          {secondary && <div className="text-xs text-slate-500">{secondary}</div>}
                          {desc && (
                            <div className="text-xs text-slate-400 truncate max-w-xs mt-0.5">{desc}</div>
                          )}
                        </>
                      );
                    })()}
                  </td>
                  <td className="px-4 py-3 text-center hidden md:table-cell">
                    <span className="text-xs bg-white/10 text-slate-300 px-2 py-0.5 rounded-full font-medium">
                      {cat._count.products}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${cat.isActive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/10 text-slate-500'}`}>
                      {cat.isActive ? t(lang, 'common.active') : t(lang, 'common.inactive')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setModal(cat)}
                        title={t(lang, 'common.edit')}
                        className="p-1.5 text-slate-400 hover:text-brand-orange hover:bg-brand-orange/10 rounded-lg transition"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <DeleteCell id={cat.id} lang={lang} isActive={cat.isActive} onDeleted={handleDeleted} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {data && data.pages > 1 && (
        <div className="bg-navy-900 border-t border-white/10 px-5 py-3 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400">{t(lang, 'common.page')} {page} {t(lang, 'common.of')} {data.pages} — {data.total} {t(lang, 'unit.categories')}</span>
          <div className="flex gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 transition">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => setPage(p => Math.min(data.pages, p + 1))} disabled={page === data.pages} className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 transition">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Add/Edit modal */}
      {modal !== null && (
        <CategoryModal
          category={modal === 'new' ? null : modal}
          lang={lang}
          onClose={() => setModal(null)}
          onSaved={handleSaved}
        />
      )}

    </div>
  );
}
