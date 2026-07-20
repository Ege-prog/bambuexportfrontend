import { useState, useEffect, useCallback, useRef, FormEvent } from 'react';
import {
  Layers, Search, Pencil, X, Loader2, ChevronLeft, ChevronRight,
  Check, Upload, Link, Image, AlertTriangle,
} from 'lucide-react';
import { adminFetch } from '../../lib/adminApi';
import { useToast } from './Toast';
import { useDebouncedValue } from '../../lib/useDebouncedValue';
import { ModalShell } from './ModalShell';
import { Language } from '../../types';
import { t } from '../../lib/adminTranslations';

// ── Types ─────────────────────────────────────────────────────────────────────

interface Category {
  id: number;
  slug: string;
  nameEn: string;
  nameTr: string;
  shortDescEn: string;
  shortDescTr: string;
  imageUrl: string;
  sortOrder: number;
  isActive: boolean;
  _count: { products: number };
}

interface CatsPage {
  categories: Category[];
  total: number;
  page: number;
  pages: number;
}

interface FormState {
  nameEn: string;
  nameTr: string;
  shortDescEn: string;
  shortDescTr: string;
  imageUrl: string;
  sortOrder: number;
  isActive: boolean;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const INP = 'w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all';
const LBL = 'block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1';

// ── Image Uploader ─────────────────────────────────────────────────────────────

function ImageUploader({
  value,
  lang,
  onChange,
}: {
  value: string;
  lang: Language;
  onChange: (url: string) => void;
}) {
  const [tab,       setTab]       = useState<'upload' | 'url'>('upload');
  const [uploading, setUploading] = useState(false);
  const [error,     setError]     = useState<string | null>(null);
  const [urlInput,  setUrlInput]  = useState(value.startsWith('http') ? value : '');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const token = localStorage.getItem('bambu_admin_token');
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) { setError(json.error ?? t(lang, 'uploader.uploadFailed')); return; }
      onChange(json.url);
    } catch {
      setError(t(lang, 'uploader.uploadFailedNetwork'));
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleUrlSave = () => {
    onChange(urlInput.trim());
  };

  return (
    <div className="space-y-3">
      {/* Preview */}
      {value && (
        <div className="relative w-full h-36 rounded-xl overflow-hidden bg-white/5 border border-white/10">
          <img
            src={value}
            alt="Category"
            className="w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black/80 text-white rounded-full transition"
            title={t(lang, 'uploader.removeImage')}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Tab switcher */}
      <div className="flex gap-1 bg-white/5 rounded-lg p-1">
        <button
          type="button"
          onClick={() => setTab('upload')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition ${tab === 'upload' ? 'bg-white/15 shadow text-white' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <Upload className="w-3.5 h-3.5" /> {t(lang, 'uploader.uploadFile')}
        </button>
        <button
          type="button"
          onClick={() => setTab('url')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition ${tab === 'url' ? 'bg-white/15 shadow text-white' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <Link className="w-3.5 h-3.5" /> {t(lang, 'uploader.pasteUrl')}
        </button>
      </div>

      {tab === 'upload' ? (
        <div
          onDrop={handleDrop}
          onDragOver={e => e.preventDefault()}
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-white/15 hover:border-brand-orange/50 rounded-xl p-6 text-center cursor-pointer transition-all"
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2 text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin text-brand-orange" />
              <span className="text-xs">{t(lang, 'uploader.uploading')}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-slate-400">
              <Image className="w-7 h-7 opacity-50" />
              <div className="text-xs leading-relaxed">
                <span className="font-semibold text-brand-orange">{t(lang, 'uploader.clickToUpload')}</span> {t(lang, 'uploader.orDragDrop')}
                <br />
                <span className="text-slate-500">{t(lang, 'uploader.fileTypes')}</span>
              </div>
            </div>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
          />
        </div>
      ) : (
        <div className="flex gap-2">
          <input
            type="url"
            className={`${INP} flex-1`}
            placeholder="https://example.com/image.jpg"
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleUrlSave(); } }}
          />
          <button
            type="button"
            onClick={handleUrlSave}
            className="px-3 py-2 bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-semibold rounded-lg transition shrink-0"
          >
            {t(lang, 'uploader.set')}
          </button>
        </div>
      )}

      {error && (
        <p className="text-xs text-red-400 flex items-center gap-1">
          <AlertTriangle className="w-3.5 h-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

// ── Edit Modal ────────────────────────────────────────────────────────────────

function CategoryModal({
  category,
  lang,
  onClose,
  onSaved,
}: {
  category: Category;
  lang: Language;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<FormState>({
    nameEn:     category.nameEn,
    nameTr:     category.nameTr,
    shortDescEn: category.shortDescEn,
    shortDescTr: category.shortDescTr,
    imageUrl:   category.imageUrl,
    sortOrder:  category.sortOrder,
    isActive:   category.isActive,
  });
  const initialFormRef = useRef(form);
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialFormRef.current);
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState<string | null>(null);
  const { showToast } = useToast();

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true); setError(null);
    try {
      const res = await adminFetch(`/api/admin/categories/${category.id}`, {
        method: 'PUT',
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error ?? t(lang, 'common.saveFailed'));
        return;
      }
      showToast(t(lang, 'toast.categoryUpdated'));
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
            <Layers className="w-4 h-4 text-slate-400" />
            <h2 className="font-bold text-white">{t(lang, 'categories.editTitle')}</h2>
            <span className="text-xs text-slate-500 font-mono">{category.slug}</span>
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

            {/* Image */}
            <div>
              <label className={LBL}>{t(lang, 'uploader.categoryImage')}</label>
              <ImageUploader
                value={form.imageUrl}
                lang={lang}
                onChange={url => set('imageUrl', url)}
              />
            </div>

            {/* Names */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LBL}>{t(lang, 'form.nameEn')}</label>
                <input required className={INP} value={form.nameEn} onChange={e => set('nameEn', e.target.value)} />
              </div>
              <div>
                <label className={LBL}>{t(lang, 'form.nameTr')}</label>
                <input className={INP} value={form.nameTr} onChange={e => set('nameTr', e.target.value)} />
              </div>
            </div>

            {/* Descriptions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LBL}>{t(lang, 'form.shortDescEn')}</label>
                <textarea rows={3} className={INP} value={form.shortDescEn} onChange={e => set('shortDescEn', e.target.value)} placeholder={t(lang, 'form.briefEnglishDescPh')} />
              </div>
              <div>
                <label className={LBL}>{t(lang, 'form.shortDescTr')}</label>
                <textarea rows={3} className={INP} value={form.shortDescTr} onChange={e => set('shortDescTr', e.target.value)} placeholder={t(lang, 'form.kisaTurkceDescPh')} />
              </div>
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
              {t(lang, 'common.saveChanges')}
            </button>
          </div>
        </form>
      </>
      )}
    </ModalShell>
  );
}

// ── Main Tab ──────────────────────────────────────────────────────────────────

export default function CategoriesTab({ contentLang: lang }: { contentLang: Language }) {
  const [search,  setSearch]  = useState('');
  const debouncedSearch = useDebouncedValue(search);
  const [page,    setPage]    = useState(1);
  const [data,    setData]    = useState<CatsPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Category | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '50' });
      if (debouncedSearch) params.set('search', debouncedSearch);
      const res  = await adminFetch(`/api/admin/categories?${params}`);
      const json = await res.json();
      setData(json);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [debouncedSearch]);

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
      </div>

      {/* Search */}
      <div className="bg-navy-900 border-b border-white/10 px-5 py-3 shrink-0">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          <input
            type="text"
            placeholder={t(lang, 'categories.searchPlaceholder')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
          />
        </div>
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
                <th className="px-4 py-3 w-16" />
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
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setEditing(cat)}
                      title={t(lang, 'common.edit')}
                      className="p-1.5 text-slate-400 hover:text-brand-orange hover:bg-brand-orange/10 rounded-lg transition"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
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

      {/* Edit modal */}
      {editing && (
        <CategoryModal
          category={editing}
          lang={lang}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); load(); }}
        />
      )}

    </div>
  );
}
