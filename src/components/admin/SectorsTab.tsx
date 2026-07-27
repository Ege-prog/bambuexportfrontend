import { useState, useEffect, useCallback, useRef, FormEvent } from 'react';
import {
  Compass, Search, Plus, Pencil, Trash2, X, Loader2, Layers,
  ChevronLeft, ChevronRight, Check, AlertTriangle, Minus,
} from 'lucide-react';
import { adminFetch } from '../../lib/adminApi';
import { useToast } from './Toast';
import { useDebouncedValue } from '../../lib/useDebouncedValue';
import { ModalShell } from './ModalShell';
import { IconPicker } from './IconPicker';
import { SectorCategoriesModal } from './SectorCategoriesModal';
import { DynamicIcon } from '../DynamicIcon';
import { DEFAULT_ICON_ID } from '../../lib/iconMap';
import { Language } from '../../types';
import { t } from '../../lib/adminTranslations';

// ── Types ────────────────────────────────────────────────────────────────────

interface KeyProduct {
  en: string;
  tr: string;
}

interface Sector {
  id: number;
  slug: string;
  nameEn: string;
  nameTr: string;
  iconName: string;
  descriptionEn: string;
  descriptionTr: string;
  keyProducts: KeyProduct[];
  sortOrder: number;
  isActive: boolean;
}

interface SectorsPage {
  sectors: Sector[];
  total: number;
  page: number;
  pages: number;
}

interface FormState {
  nameEn: string;
  nameTr: string;
  iconName: string;
  descriptionEn: string;
  descriptionTr: string;
  keyProducts: KeyProduct[];
  sortOrder: number;
  isActive: boolean;
}

const EMPTY_FORM: FormState = {
  nameEn: '', nameTr: '', iconName: DEFAULT_ICON_ID,
  descriptionEn: '', descriptionTr: '',
  keyProducts: [],
  sortOrder: 0,
  isActive: true,
};

// ── Helpers ──────────────────────────────────────────────────────────────────

const INP = 'w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all';
const LBL = 'block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1';

// ── Modal ────────────────────────────────────────────────────────────────────

function SectorModal({
  editing,
  lang,
  onClose,
  onSaved,
}: {
  editing: Sector | null;
  lang: Language;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<FormState>(() =>
    editing
      ? {
          nameEn:        editing.nameEn,
          nameTr:        editing.nameTr,
          iconName:      editing.iconName,
          descriptionEn: editing.descriptionEn,
          descriptionTr: editing.descriptionTr,
          keyProducts:   editing.keyProducts,
          sortOrder:     editing.sortOrder,
          isActive:      editing.isActive,
        }
      : { ...EMPTY_FORM }
  );
  const initialFormRef = useRef(form);
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialFormRef.current);
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState<string | null>(null);
  const { showToast } = useToast();

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const setKeyProduct = (i: number, field: keyof KeyProduct, v: string) =>
    setForm(prev => {
      const items = [...prev.keyProducts];
      items[i] = { ...items[i], [field]: v };
      return { ...prev, keyProducts: items };
    });

  const addKeyProduct = () =>
    setForm(prev => ({ ...prev, keyProducts: [...prev.keyProducts, { en: '', tr: '' }] }));

  const removeKeyProduct = (i: number) =>
    setForm(prev => ({ ...prev, keyProducts: prev.keyProducts.filter((_, idx) => idx !== i) }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.nameEn.trim())   { setError(t(lang, 'form.requiredEnglishName')); return; }
    if (!form.iconName.trim()) { setError(t(lang, 'form.requiredIconName')); return; }
    setSaving(true); setError(null);
    try {
      const payload = {
        nameEn:        form.nameEn.trim(),
        nameTr:        form.nameTr.trim(),
        iconName:      form.iconName.trim(),
        descriptionEn: form.descriptionEn.trim(),
        descriptionTr: form.descriptionTr.trim(),
        keyProducts:   form.keyProducts
                         .map(kp => ({ en: kp.en.trim(), tr: kp.tr.trim() }))
                         .filter(kp => kp.en || kp.tr),
        sortOrder:     form.sortOrder,
        isActive:      form.isActive,
      };

      const res = editing
        ? await adminFetch(`/api/admin/sectors/${editing.id}`, {
            method: 'PUT', body: JSON.stringify(payload),
          })
        : await adminFetch('/api/admin/sectors', {
            method: 'POST', body: JSON.stringify(payload),
          });

      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error ?? t(lang, 'common.saveFailed'));
        return;
      }
      showToast(editing ? t(lang, 'toast.sectorUpdated') : t(lang, 'toast.sectorCreated'));
      onSaved();
    } catch {
      setError(t(lang, 'common.networkError'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell isDirty={isDirty} onClose={onClose} maxWidth="max-w-2xl">
      {requestClose => (
      <>
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Compass className="w-4 h-4 text-slate-400" />
            <h2 className="font-bold text-white">{editing ? t(lang, 'sectors.editTitle') : t(lang, 'sectors.addTitle')}</h2>
          </div>
          <button onClick={requestClose} className="p-1.5 hover:bg-white/10 rounded-lg transition">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="px-6 py-6 space-y-5 max-h-[72vh] overflow-y-auto">

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-3 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" /> {error}
              </div>
            )}

            {/* Names */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LBL}>{t(lang, 'form.nameEn')}</label>
                <input required className={INP} value={form.nameEn} onChange={e => set('nameEn', e.target.value)} placeholder={t(lang, 'form.englishNamePh')} />
              </div>
              <div>
                <label className={LBL}>{t(lang, 'form.nameTr')}</label>
                <input className={INP} value={form.nameTr} onChange={e => set('nameTr', e.target.value)} placeholder={t(lang, 'form.turkishNamePh')} />
              </div>
            </div>

            {/* Icon */}
            <div>
              <label className={LBL}>{t(lang, 'form.iconName')}</label>
              <IconPicker value={form.iconName} onChange={id => set('iconName', id)} />
              <p className="text-[11px] text-slate-500 mt-1">{t(lang, 'form.iconHelp')}</p>
            </div>

            {/* Descriptions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LBL}>{t(lang, 'form.descriptionEn')}</label>
                <textarea rows={3} className={INP} value={form.descriptionEn} onChange={e => set('descriptionEn', e.target.value)} placeholder={t(lang, 'form.englishDescPh')} />
              </div>
              <div>
                <label className={LBL}>{t(lang, 'form.descriptionTr')}</label>
                <textarea rows={3} className={INP} value={form.descriptionTr} onChange={e => set('descriptionTr', e.target.value)} placeholder={t(lang, 'form.turkishDescPh')} />
              </div>
            </div>

            {/* Key products ("Core Chemicals" tags on the public sector card) */}
            <div>
              <label className={LBL}>{t(lang, 'sectors.keyProducts')}</label>
              <div className="space-y-2">
                {form.keyProducts.map((kp, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      className={`${INP} flex-1`}
                      value={kp.en}
                      onChange={e => setKeyProduct(i, 'en', e.target.value)}
                      placeholder={t(lang, 'form.englishNamePh')}
                    />
                    <input
                      className={`${INP} flex-1`}
                      value={kp.tr}
                      onChange={e => setKeyProduct(i, 'tr', e.target.value)}
                      placeholder={t(lang, 'form.turkishNamePh')}
                    />
                    <button
                      type="button"
                      onClick={() => removeKeyProduct(i)}
                      className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition shrink-0"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addKeyProduct}
                className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-brand-orange hover:text-brand-orange-hover transition"
              >
                <Plus className="w-3.5 h-3.5" /> {t(lang, 'sectors.addKeyProduct')}
              </button>
            </div>

            {/* Sort order + Active */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:items-end">
              <div>
                <label className={LBL}>{t(lang, 'form.sortOrder')}</label>
                <input
                  type="number"
                  className={INP}
                  value={form.sortOrder}
                  onChange={e => set('sortOrder', parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="pb-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <div
                    onClick={() => set('isActive', !form.isActive)}
                    className={`w-10 h-5 rounded-full transition-colors relative ${form.isActive ? 'bg-brand-orange' : 'bg-white/15'}`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.isActive ? 'translate-x-5' : ''}`} />
                  </div>
                  <span className="text-sm text-slate-300 font-medium">{t(lang, 'form.active')}</span>
                </label>
              </div>
            </div>

          </div>

          <div className="px-6 py-4 border-t border-white/10 flex justify-end gap-3">
            <button type="button" onClick={requestClose} className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition">
              {t(lang, 'common.cancel')}
            </button>
            <button type="submit" disabled={saving} className="px-5 py-2 bg-brand-orange hover:bg-brand-orange-hover disabled:opacity-60 text-white text-sm font-semibold rounded-lg flex items-center gap-2 transition shadow-sm shadow-brand-orange/20">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              {editing ? t(lang, 'common.saveChanges') : t(lang, 'sectors.createSector')}
            </button>
          </div>
        </form>
      </>
      )}
    </ModalShell>
  );
}

// ── Delete confirm inline component ──────────────────────────────────────────

function DeleteCell({ id, lang, isActive, onDeleted }: { id: number; lang: Language; isActive: boolean; onDeleted: () => void }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting,   setDeleting]   = useState(false);
  const { showToast } = useToast();

  const restore = async () => {
    try {
      const res = await adminFetch(`/api/admin/sectors/${id}/restore`, { method: 'PATCH' });
      if (!res.ok) {
        showToast(t(lang, 'toast.sectorRestoreFailed'), 'error');
        return;
      }
      showToast(t(lang, 'toast.sectorRestored'));
      onDeleted();
    } catch {
      showToast(t(lang, 'toast.sectorRestoreNetworkError'), 'error');
    }
  };

  const doDelete = async () => {
    setDeleting(true);
    try {
      const res = await adminFetch(`/api/admin/sectors/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        showToast(t(lang, 'toast.sectorDeleteFailed'), 'error');
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (json.hardDeleted) {
        showToast(t(lang, 'toast.sectorHardDeleted'));
      } else {
        showToast(t(lang, 'toast.sectorDeleted'), 'success', {
          action: { label: t(lang, 'common.undo'), onClick: restore },
          durationMs: 6000,
        });
      }
      onDeleted();
    } catch {
      showToast(t(lang, 'toast.sectorDeleteNetworkError'), 'error');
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

export default function SectorsTab({ contentLang: lang }: { contentLang: Language }) {
  const [search,  setSearch]  = useState('');
  const debouncedSearch = useDebouncedValue(search);
  const [page,    setPage]    = useState(1);
  const [activeOnly, setActiveOnly] = useState(true);
  const [data,    setData]    = useState<SectorsPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [modal,   setModal]   = useState<'new' | Sector | null>(null);
  const [viewingCategories, setViewingCategories] = useState<Sector | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '50' });
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (activeOnly)      params.set('isActive', 'true');
      const res  = await adminFetch(`/api/admin/sectors?${params}`);
      const json: SectorsPage = await res.json();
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
          <Compass className="w-5 h-5 text-slate-400" />
          <h1 className="font-bold text-white">{t(lang, 'sectors.title')}</h1>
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
          <Plus className="w-4 h-4" /> {t(lang, 'sectors.addSector')}
        </button>
      </div>

      {/* Filters */}
      <div className="bg-navy-900 border-b border-white/10 px-5 py-3 flex flex-wrap items-center gap-3 shrink-0">
        <div className="relative max-w-sm flex-1 min-w-40">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          <input
            type="text"
            placeholder={t(lang, 'sectors.searchPlaceholder')}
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
        ) : !data?.sectors.length ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-500">
            <Compass className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">{t(lang, 'sectors.empty')}</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-white/5 border-b border-white/10 sticky top-0">
              <tr>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest w-16">{t(lang, 'sectors.colIcon')}</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t(lang, 'sectors.colSector')}</th>
                <th className="text-center px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest hidden md:table-cell">{t(lang, 'sectors.colSort')}</th>
                <th className="text-center px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t(lang, 'common.status')}</th>
                <th className="px-4 py-3 w-24" />
              </tr>
            </thead>
            <tbody className="bg-navy-900 divide-y divide-white/5">
              {data.sectors.map(s => (
                <tr key={s.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                      <DynamicIcon name={s.iconName} className="w-4.5 h-4.5 text-slate-400" />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {(() => {
                      const primary = lang === 'tr' ? (s.nameTr || s.nameEn) : s.nameEn;
                      const secondary = lang === 'tr' ? s.nameEn : s.nameTr;
                      const desc = lang === 'tr' ? (s.descriptionTr || s.descriptionEn) : s.descriptionEn;
                      return (
                        <button
                          onClick={() => setViewingCategories(s)}
                          title={t(lang, 'sectors.viewCategories')}
                          className="text-left"
                        >
                          <div className="font-semibold text-white hover:text-brand-orange transition-colors">{primary}</div>
                          {secondary && <div className="text-xs text-slate-500">{secondary}</div>}
                          {desc && (
                            <div className="text-xs text-slate-400 truncate max-w-xs mt-0.5">{desc}</div>
                          )}
                        </button>
                      );
                    })()}
                  </td>
                  <td className="px-4 py-3 text-center hidden md:table-cell">
                    <span className="text-xs bg-white/10 text-slate-300 px-2 py-0.5 rounded-full font-medium">
                      {s.sortOrder}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${s.isActive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/10 text-slate-500'}`}>
                      {s.isActive ? t(lang, 'common.active') : t(lang, 'common.inactive')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setViewingCategories(s)}
                        title={t(lang, 'sectors.viewCategories')}
                        className="p-1.5 text-slate-400 hover:text-brand-orange hover:bg-brand-orange/10 rounded-lg transition"
                      >
                        <Layers className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setModal(s)}
                        title={t(lang, 'common.edit')}
                        className="p-1.5 text-slate-400 hover:text-brand-orange hover:bg-brand-orange/10 rounded-lg transition"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <DeleteCell id={s.id} lang={lang} isActive={s.isActive} onDeleted={handleDeleted} />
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
          <span className="text-xs text-slate-400">{t(lang, 'common.page')} {page} {t(lang, 'common.of')} {data.pages} &mdash; {data.total} {t(lang, 'unit.sectors')}</span>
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
        <SectorModal
          editing={modal === 'new' ? null : modal}
          lang={lang}
          onClose={() => setModal(null)}
          onSaved={handleSaved}
        />
      )}

      {/* Categories within a sector */}
      {viewingCategories && (
        <SectorCategoriesModal
          sector={viewingCategories}
          lang={lang}
          onClose={() => setViewingCategories(null)}
        />
      )}

    </div>
  );
}
