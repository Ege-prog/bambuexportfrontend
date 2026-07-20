import { useState, useEffect, useCallback, useRef, FormEvent } from 'react';
import {
  Package, Search, Plus, Pencil, Trash2, X, Loader2,
  ChevronLeft, ChevronRight, Check, AlertTriangle,
} from 'lucide-react';
import { adminFetch } from '../../lib/adminApi';
import { useToast } from './Toast';
import { useDebouncedValue } from '../../lib/useDebouncedValue';
import { ModalShell } from './ModalShell';
import { Language } from '../../types';
import { t } from '../../lib/adminTranslations';

// ── Types ────────────────────────────────────────────────────────────────────

interface Category {
  id: number;
  nameEn: string;
  nameTr: string;
}

interface Product {
  id: number;
  nameEn: string;
  nameTr: string;
  casNumber: string | null;
  formula: string | null;
  purityEn: string | null;
  purityTr: string | null;
  packagingEn: string | null;
  packagingTr: string | null;
  descriptionEn: string | null;
  descriptionTr: string | null;
  applications: { en: string }[];
  isActive: boolean;
  categoryId: number | null;
  category: { id: number; nameEn: string; nameTr: string } | null;
}

interface ProductsPage {
  products: Product[];
  total: number;
  page: number;
  pages: number;
}

interface FormState {
  nameEn: string;
  nameTr: string;
  casNumber: string;
  formula: string;
  purityEn: string;
  purityTr: string;
  packagingEn: string;
  packagingTr: string;
  descriptionEn: string;
  descriptionTr: string;
  applications: string[];
  isActive: boolean;
  categoryId: string;
}

const EMPTY_FORM: FormState = {
  nameEn: '', nameTr: '', casNumber: '', formula: '',
  purityEn: '', purityTr: '', packagingEn: '', packagingTr: '',
  descriptionEn: '', descriptionTr: '',
  applications: [''],
  isActive: true,
  categoryId: '',
};

// ── Helpers ──────────────────────────────────────────────────────────────────

const INP = 'w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all';
const LBL = 'block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1';

// ── Modal ────────────────────────────────────────────────────────────────────

function ProductModal({
  editing,
  categories,
  lang,
  onClose,
  onSaved,
}: {
  editing: Product | null;
  categories: Category[];
  lang: Language;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<FormState>(() =>
    editing
      ? {
          nameEn:        editing.nameEn,
          nameTr:        editing.nameTr,
          casNumber:     editing.casNumber     ?? '',
          formula:       editing.formula       ?? '',
          purityEn:      editing.purityEn      ?? '',
          purityTr:      editing.purityTr      ?? '',
          packagingEn:   editing.packagingEn   ?? '',
          packagingTr:   editing.packagingTr   ?? '',
          descriptionEn: editing.descriptionEn ?? '',
          descriptionTr: editing.descriptionTr ?? '',
          applications:  editing.applications.length
                           ? editing.applications.map(a => a.en)
                           : [''],
          isActive:  editing.isActive,
          categoryId: String(editing.categoryId ?? ''),
        }
      : { ...EMPTY_FORM }
  );
  const initialFormRef = useRef(form);
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialFormRef.current);
  const [saving, setSaving]   = useState(false);
  const [error,  setError]    = useState<string | null>(null);
  const { showToast } = useToast();

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const setApp = (i: number, v: string) =>
    setForm(prev => {
      const apps = [...prev.applications];
      apps[i] = v;
      return { ...prev, applications: apps };
    });

  const addApp    = () => setForm(prev => ({ ...prev, applications: [...prev.applications, ''] }));
  const removeApp = (i: number) =>
    setForm(prev => ({
      ...prev,
      applications: prev.applications.filter((_, idx) => idx !== i),
    }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.nameEn.trim())  { setError(t(lang, 'form.requiredEnglishName')); return; }
    if (!form.categoryId)     { setError(t(lang, 'form.selectCategory')); return; }
    setSaving(true); setError(null);
    try {
      const payload = {
        nameEn:        form.nameEn.trim(),
        nameTr:        form.nameTr.trim(),
        casNumber:     form.casNumber.trim()     || null,
        formula:       form.formula.trim()       || null,
        purityEn:      form.purityEn.trim(),
        purityTr:      form.purityTr.trim(),
        packagingEn:   form.packagingEn.trim(),
        packagingTr:   form.packagingTr.trim(),
        descriptionEn: form.descriptionEn.trim(),
        descriptionTr: form.descriptionTr.trim(),
        applications:  form.applications
                         .map(s => s.trim())
                         .filter(Boolean)
                         .map(en => ({ en })),
        isActive:   form.isActive,
        categoryId: Number(form.categoryId),
      };

      const res = editing
        ? await adminFetch(`/api/admin/products/${editing.id}`, {
            method: 'PUT', body: JSON.stringify(payload),
          })
        : await adminFetch('/api/admin/products', {
            method: 'POST', body: JSON.stringify(payload),
          });

      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error ?? t(lang, 'common.saveFailed'));
        return;
      }
      showToast(editing ? t(lang, 'toast.productUpdated') : t(lang, 'toast.productCreated'));
      onSaved();
    } catch {
      setError(t(lang, 'common.networkError'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell isDirty={isDirty} onClose={onClose}>
      {requestClose => (
      <>
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Package className="w-4 h-4 text-slate-400" />
            <h2 className="font-bold text-white">{editing ? t(lang, 'products.editTitle') : t(lang, 'products.addTitle')}</h2>
          </div>
          <button onClick={requestClose} className="p-1.5 hover:bg-white/10 rounded-lg transition">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="px-6 py-6 space-y-6 max-h-[70vh] overflow-y-auto">

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-3 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" /> {error}
              </div>
            )}

            {/* Category + Active */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LBL}>{t(lang, 'form.category')}</label>
                <select
                  value={form.categoryId}
                  onChange={e => set('categoryId', e.target.value)}
                  className={INP}
                >
                  <option value="" className="bg-navy-900">{t(lang, 'form.categoryNone')}</option>
                  {categories.map(c => (
                    <option key={c.id} value={String(c.id)} className="bg-navy-900">{lang === 'tr' ? (c.nameTr || c.nameEn) : c.nameEn}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col justify-end">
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

            {/* CAS + Formula */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LBL}>{t(lang, 'form.casNumber')}</label>
                <input className={INP} value={form.casNumber} onChange={e => set('casNumber', e.target.value)} placeholder="e.g. 7664-41-7" />
              </div>
              <div>
                <label className={LBL}>{t(lang, 'form.formula')}</label>
                <input className={INP} value={form.formula} onChange={e => set('formula', e.target.value)} placeholder="e.g. NH₃" />
              </div>
            </div>

            {/* Purity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LBL}>{t(lang, 'form.purityEn')}</label>
                <input className={INP} value={form.purityEn} onChange={e => set('purityEn', e.target.value)} placeholder="e.g. ≥99.5%" />
              </div>
              <div>
                <label className={LBL}>{t(lang, 'form.purityTr')}</label>
                <input className={INP} value={form.purityTr} onChange={e => set('purityTr', e.target.value)} placeholder="e.g. ≥%99,5" />
              </div>
            </div>

            {/* Packaging */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LBL}>{t(lang, 'form.packagingEn')}</label>
                <input className={INP} value={form.packagingEn} onChange={e => set('packagingEn', e.target.value)} placeholder="e.g. 25 kg bags" />
              </div>
              <div>
                <label className={LBL}>{t(lang, 'form.packagingTr')}</label>
                <input className={INP} value={form.packagingTr} onChange={e => set('packagingTr', e.target.value)} placeholder="e.g. 25 kg çuval" />
              </div>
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

            {/* Applications */}
            <div>
              <label className={LBL}>{t(lang, 'form.applications')}</label>
              <div className="space-y-2">
                {form.applications.map((app, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      className={`${INP} flex-1`}
                      value={app}
                      onChange={e => setApp(i, e.target.value)}
                      placeholder={`${lang === 'tr' ? 'Uygulama' : 'Application'} ${i + 1}`}
                    />
                    {form.applications.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeApp(i)}
                        className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addApp}
                  className="text-xs font-semibold text-brand-orange hover:text-brand-orange-hover transition flex items-center gap-1 mt-1"
                >
                  <Plus className="w-3.5 h-3.5" /> {t(lang, 'form.addApplication')}
                </button>
              </div>
            </div>

          </div>

          {/* Modal footer */}
          <div className="px-6 py-4 border-t border-white/10 flex justify-end gap-3">
            <button
              type="button"
              onClick={requestClose}
              className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition"
            >
              {t(lang, 'common.cancel')}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 bg-brand-orange hover:bg-brand-orange-hover disabled:opacity-60 text-white text-sm font-semibold rounded-lg flex items-center gap-2 transition shadow-sm shadow-brand-orange/20"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              {editing ? t(lang, 'common.saveChanges') : t(lang, 'products.createProduct')}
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
      const res = await adminFetch(`/api/admin/products/${id}/restore`, { method: 'PATCH' });
      if (!res.ok) {
        showToast(t(lang, 'toast.productRestoreFailed'), 'error');
        return;
      }
      showToast(t(lang, 'toast.productRestored'));
      onDeleted();
    } catch {
      showToast(t(lang, 'toast.productRestoreNetworkError'), 'error');
    }
  };

  const doDelete = async () => {
    setDeleting(true);
    try {
      const res = await adminFetch(`/api/admin/products/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        showToast(t(lang, 'toast.productDeleteFailed'), 'error');
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (json.hardDeleted) {
        showToast(t(lang, 'toast.productHardDeleted'));
      } else {
        showToast(t(lang, 'toast.productDeleted'), 'success', {
          action: { label: t(lang, 'common.undo'), onClick: restore },
          durationMs: 6000,
        });
      }
      onDeleted();
    } catch {
      showToast(t(lang, 'toast.productDeleteNetworkError'), 'error');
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

// ── Main component ────────────────────────────────────────────────────────────

export default function ProductsTab({ contentLang: lang }: { contentLang: Language }) {
  const [search,     setSearch]     = useState('');
  const debouncedSearch = useDebouncedValue(search);
  const [catFilter,  setCatFilter]  = useState('');
  const [activeOnly, setActiveOnly] = useState(true);
  const [page,       setPage]       = useState(1);
  const [data,       setData]       = useState<ProductsPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [modal,      setModal]      = useState<'new' | Product | null>(null);
  const { showToast } = useToast();

  // Load categories once
  useEffect(() => {
    adminFetch('/api/admin/categories?limit=200')
      .then(r => {
        if (!r.ok) throw new Error('failed');
        return r.json();
      })
      .then(j => setCategories(j.categories ?? j ?? []))
      .catch(() => showToast(t(lang, 'toast.categoriesLoadFailed'), 'error'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20' });
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (catFilter)  params.set('categoryId', catFilter);
      if (activeOnly) params.set('isActive', 'true');
      const res  = await adminFetch(`/api/admin/products?${params}`);
      const json = await res.json();
      setData(json);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, catFilter, activeOnly, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [debouncedSearch, catFilter, activeOnly]);

  const handleSaved = () => { setModal(null); load(); };
  const handleDeleted = () => { load(); };

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* Header */}
      <div className="bg-navy-900 border-b border-white/10 px-5 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <Package className="w-5 h-5 text-slate-400" />
          <h1 className="font-bold text-white">{t(lang, 'products.title')}</h1>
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
          <Plus className="w-4 h-4" /> {t(lang, 'products.addProduct')}
        </button>
      </div>

      {/* Filters */}
      <div className="bg-navy-900 border-b border-white/10 px-5 py-3 flex flex-wrap gap-3 shrink-0">
        {/* Search */}
        <div className="relative flex-1 min-w-40">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          <input
            type="text"
            placeholder={t(lang, 'products.searchPlaceholder')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
          />
        </div>

        {/* Category filter */}
        <select
          value={catFilter}
          onChange={e => setCatFilter(e.target.value)}
          className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-brand-orange transition-all"
        >
          <option value="" className="bg-navy-900">{t(lang, 'products.allCategories')}</option>
          {categories.map(c => (
            <option key={c.id} value={String(c.id)} className="bg-navy-900">{lang === 'tr' ? (c.nameTr || c.nameEn) : c.nameEn}</option>
          ))}
        </select>

        {/* Active-only toggle */}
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
            <Loader2 className="w-4 h-4 animate-spin" /> {t(lang, 'common.loading')}
          </div>
        ) : !data?.products.length ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-500">
            <Package className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">{t(lang, 'products.empty')}</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-white/5 border-b border-white/10 sticky top-0">
              <tr>
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t(lang, 'products.colProduct')}</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest hidden md:table-cell">{t(lang, 'products.colCas')}</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest hidden lg:table-cell">{t(lang, 'products.colCategory')}</th>
                <th className="text-center px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t(lang, 'common.status')}</th>
                <th className="px-4 py-3 w-24" />
              </tr>
            </thead>
            <tbody className="bg-navy-900 divide-y divide-white/5">
              {data.products.map(p => (
                <tr key={p.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3">
                    {(() => {
                      const primary = lang === 'tr' ? (p.nameTr || p.nameEn) : p.nameEn;
                      const secondary = lang === 'tr' ? p.nameEn : p.nameTr;
                      return (
                        <>
                          <div className="font-semibold text-white truncate max-w-xs">{primary}</div>
                          {secondary && <div className="text-xs text-slate-500 truncate">{secondary}</div>}
                        </>
                      );
                    })()}
                  </td>
                  <td className="px-4 py-3 text-slate-400 hidden md:table-cell font-mono text-xs">{p.casNumber ?? '—'}</td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    {p.category
                      ? <span className="text-xs bg-white/10 text-slate-300 px-2 py-0.5 rounded-md font-medium">
                          {lang === 'tr' ? (p.category.nameTr || p.category.nameEn) : p.category.nameEn}
                        </span>
                      : <span className="text-slate-600 text-xs">—</span>
                    }
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${p.isActive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/10 text-slate-500'}`}>
                      {p.isActive ? t(lang, 'common.active') : t(lang, 'common.inactive')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setModal(p)}
                        title={t(lang, 'common.edit')}
                        className="p-1.5 text-slate-400 hover:text-brand-orange hover:bg-brand-orange/10 rounded-lg transition"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <DeleteCell id={p.id} lang={lang} isActive={p.isActive} onDeleted={handleDeleted} />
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
          <span className="text-xs text-slate-400">
            {t(lang, 'common.page')} {page} {t(lang, 'common.of')} {data.pages} &mdash; {data.total} {t(lang, 'unit.products')}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPage(p => Math.min(data.pages, p + 1))}
              disabled={page === data.pages}
              className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Add/Edit modal */}
      {modal !== null && (
        <ProductModal
          editing={modal === 'new' ? null : modal}
          categories={categories}
          lang={lang}
          onClose={() => setModal(null)}
          onSaved={handleSaved}
        />
      )}

    </div>
  );
}
