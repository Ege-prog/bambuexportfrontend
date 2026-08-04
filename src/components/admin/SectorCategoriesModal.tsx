import { useState, useEffect, useCallback } from 'react';
import { Layers, Plus, Link2, Pencil, Trash2, X, Loader2, Image, Search } from 'lucide-react';
import { adminFetch } from '../../lib/adminApi';
import { useToast } from './Toast';
import { CategoryModal, Category } from './CategoryModal';
import { DynamicIcon } from '../DynamicIcon';
import { Language } from '../../types';
import { t } from '../../lib/adminTranslations';

interface SectorSummary {
  id: number;
  nameEn: string;
  nameTr: string;
  iconName: string;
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

// ── Link existing category ───────────────────────────────────────────────────

function LinkExistingCategoryModal({
  sectorId,
  linkedIds,
  lang,
  onClose,
  onLinked,
}: {
  sectorId: number;
  linkedIds: number[];
  lang: Language;
  onClose: () => void;
  onLinked: () => void;
}) {
  const [all, setAll] = useState<Category[] | null>(null);
  const [search, setSearch] = useState('');
  const [linkingId, setLinkingId] = useState<number | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    let cancelled = false;
    adminFetch('/api/admin/categories?limit=200')
      .then(res => res.json())
      .then(json => { if (!cancelled) setAll(json.categories ?? []); })
      .catch(() => { if (!cancelled) setAll([]); });
    return () => { cancelled = true; };
  }, []);

  const query = search.trim().toLowerCase();
  const available = (all ?? []).filter(cat =>
    !linkedIds.includes(cat.id) &&
    (!query || cat.nameEn.toLowerCase().includes(query) || cat.nameTr.toLowerCase().includes(query))
  );

  const link = async (cat: Category) => {
    setLinkingId(cat.id);
    try {
      const payload = {
        nameEn: cat.nameEn,
        nameTr: cat.nameTr,
        shortDescEn: cat.shortDescEn,
        shortDescTr: cat.shortDescTr,
        imageUrl: cat.imageUrl,
        sectorIds: [...cat.sectorIds, sectorId],
        sortOrder: cat.sortOrder,
        isActive: cat.isActive,
      };
      const res = await adminFetch(`/api/admin/categories/${cat.id}`, {
        method: 'PUT', body: JSON.stringify(payload),
      });
      if (!res.ok) {
        showToast(t(lang, 'common.saveFailed'), 'error');
        return;
      }
      showToast(t(lang, 'toast.categoryLinked'));
      onLinked();
    } catch {
      showToast(t(lang, 'common.networkError'), 'error');
    } finally {
      setLinkingId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/50 flex items-start justify-center overflow-y-auto p-4"
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative bg-navy-900 border border-white/10 rounded-2xl shadow-2xl w-full max-w-lg my-8">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Link2 className="w-4 h-4 text-slate-400" />
            <h2 className="font-bold text-white">{t(lang, 'categories.linkExisting')}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        <div className="p-4 border-b border-white/10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
            <input
              type="text"
              autoFocus
              placeholder={t(lang, 'categories.searchPlaceholder')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
            />
          </div>
        </div>

        <div className="max-h-[50vh] overflow-y-auto p-2">
          {all === null ? (
            <div className="flex items-center justify-center gap-2 h-32 text-slate-400 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" /> {t(lang, 'common.loadingEllipsis')}
            </div>
          ) : available.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-slate-500">
              <Layers className="w-8 h-8 mb-2 opacity-30" />
              <p className="text-sm">{t(lang, 'categories.noneToLink')}</p>
            </div>
          ) : (
            <div className="space-y-1">
              {available.map(cat => {
                const primary = lang === 'tr' ? (cat.nameTr || cat.nameEn) : cat.nameEn;
                const secondary = lang === 'tr' ? cat.nameEn : cat.nameTr;
                return (
                  <div key={cat.id} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition">
                    <div className="w-10 h-8 rounded-md overflow-hidden bg-white/5 shrink-0">
                      {cat.imageUrl ? (
                        <img src={cat.imageUrl} alt={cat.nameEn} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Image className="w-3.5 h-3.5 text-slate-600" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white truncate">{primary}</div>
                      {secondary && <div className="text-xs text-slate-500 truncate">{secondary}</div>}
                    </div>
                    <button
                      onClick={() => link(cat)}
                      disabled={linkingId === cat.id}
                      className="flex items-center gap-1 px-2.5 py-1.5 bg-brand-orange/15 hover:bg-brand-orange/25 text-brand-orange text-xs font-semibold rounded-lg transition disabled:opacity-50 shrink-0"
                    >
                      {linkingId === cat.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                      {t(lang, 'common.add')}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Panel ────────────────────────────────────────────────────────────────────

interface SectorCategoriesModalProps {
  sector: SectorSummary;
  lang: Language;
  onClose: () => void;
}

/**
 * Lets an admin manage the categories belonging to a single sector: view,
 * add (pre-scoped to this sector), edit, and delete — all without leaving
 * the sector's context.
 */
export function SectorCategoriesModal({ sector, lang, onClose }: SectorCategoriesModalProps) {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<'new' | Category | null>(null);
  const [linking, setLinking] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ sectorId: String(sector.id), limit: '200' });
      const res = await adminFetch(`/api/admin/categories?${params}`);
      const json = await res.json();
      setCategories(json.categories ?? []);
    } finally {
      setLoading(false);
    }
  }, [sector.id]);

  useEffect(() => { load(); }, [load]);

  const sectorName = lang === 'tr' ? (sector.nameTr || sector.nameEn) : sector.nameEn;
  const handleSaved = () => { setModal(null); load(); };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center overflow-y-auto p-4"
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative bg-navy-900 border border-white/10 rounded-2xl shadow-2xl w-full max-w-3xl my-8">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <DynamicIcon name={sector.iconName} className="w-4 h-4 text-slate-400" />
            <h2 className="font-bold text-white">{sectorName}</h2>
            <span className="text-xs text-slate-500">{t(lang, 'categories.title')}</span>
            {categories && (
              <span className="text-xs bg-white/10 text-slate-400 px-2 py-0.5 rounded-full font-medium">
                {categories.length}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLinking(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold rounded-lg transition"
            >
              <Link2 className="w-3.5 h-3.5" /> {t(lang, 'categories.linkExisting')}
            </button>
            <button
              onClick={() => setModal('new')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-semibold rounded-lg transition shadow-sm shadow-brand-orange/20"
            >
              <Plus className="w-3.5 h-3.5" /> {t(lang, 'categories.addCategory')}
            </button>
            <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition">
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        <div className="max-h-[70vh] overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center gap-2 h-40 text-slate-400 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" /> {t(lang, 'common.loadingEllipsis')}
            </div>
          ) : !categories?.length ? (
            <div className="flex flex-col items-center justify-center h-40 text-slate-500">
              <Layers className="w-10 h-10 mb-3 opacity-30" />
              <p className="text-sm">{t(lang, 'categories.empty')}</p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-white/5 border-b border-white/10 sticky top-0">
                <tr>
                  <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest w-16">{t(lang, 'categories.colImage')}</th>
                  <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t(lang, 'categories.colCategory')}</th>
                  <th className="text-center px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest hidden sm:table-cell">{t(lang, 'categories.colProducts')}</th>
                  <th className="text-center px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t(lang, 'common.status')}</th>
                  <th className="px-4 py-3 w-24" />
                </tr>
              </thead>
              <tbody className="bg-navy-900 divide-y divide-white/5">
                {categories.map(cat => (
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
                        return (
                          <>
                            <div className="font-semibold text-white">{primary}</div>
                            {secondary && <div className="text-xs text-slate-500">{secondary}</div>}
                          </>
                        );
                      })()}
                    </td>
                    <td className="px-4 py-3 text-center hidden sm:table-cell">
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
                        <DeleteCell id={cat.id} lang={lang} isActive={cat.isActive} onDeleted={load} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {modal !== null && (
        <CategoryModal
          category={modal === 'new' ? null : modal}
          lang={lang}
          initialSectorId={sector.id}
          onClose={() => setModal(null)}
          onSaved={handleSaved}
        />
      )}

      {linking && (
        <LinkExistingCategoryModal
          sectorId={sector.id}
          linkedIds={(categories ?? []).map(c => c.id)}
          lang={lang}
          onClose={() => setLinking(false)}
          onLinked={load}
        />
      )}
    </div>
  );
}
