import { useState, useEffect, useRef, FormEvent } from 'react';
import {
  Layers, X, Loader2, Check, Upload, Link, Image, AlertTriangle,
} from 'lucide-react';
import { adminFetch } from '../../lib/adminApi';
import { useToast } from './Toast';
import { ModalShell } from './ModalShell';
import { DynamicIcon } from '../DynamicIcon';
import { Language } from '../../types';
import { t } from '../../lib/adminTranslations';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface Category {
  id: number;
  slug: string;
  nameEn: string;
  nameTr: string;
  shortDescEn: string;
  shortDescTr: string;
  imageUrl: string;
  sectorIds: number[];
  sortOrder: number;
  isActive: boolean;
  _count: { products: number };
}

interface SectorOption {
  id: number;
  nameEn: string;
  nameTr: string;
  iconName: string;
}

interface FormState {
  nameEn: string;
  nameTr: string;
  shortDescEn: string;
  shortDescTr: string;
  imageUrl: string;
  sectorIds: number[];
  sortOrder: number;
  isActive: boolean;
}

const EMPTY_FORM: FormState = {
  nameEn: '', nameTr: '', shortDescEn: '', shortDescTr: '',
  imageUrl: '', sectorIds: [], sortOrder: 0, isActive: true,
};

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

// ── Sector multi-select ──────────────────────────────────────────────────────

function SectorMultiSelect({
  lang,
  selected,
  onToggle,
}: {
  lang: Language;
  selected: number[];
  onToggle: (sectorId: number) => void;
}) {
  const [sectors, setSectors] = useState<SectorOption[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    adminFetch('/api/admin/sectors?limit=200')
      .then(res => res.json())
      .then(json => { if (!cancelled) setSectors(json.sectors ?? []); })
      .catch(() => { if (!cancelled) setSectors([]); });
    return () => { cancelled = true; };
  }, []);

  if (sectors === null) {
    return <div className="flex items-center gap-2 text-slate-500 text-xs py-2"><Loader2 className="w-3.5 h-3.5 animate-spin" /> {t(lang, 'common.loadingEllipsis')}</div>;
  }

  if (sectors.length === 0) {
    return <p className="text-xs text-slate-500">{t(lang, 'sectors.empty')}</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {sectors.map(sector => {
        const isSelected = selected.includes(sector.id);
        const name = lang === 'tr' ? (sector.nameTr || sector.nameEn) : sector.nameEn;
        return (
          <button
            key={sector.id}
            type="button"
            onClick={() => onToggle(sector.id)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
              isSelected
                ? 'bg-brand-orange/15 text-brand-orange border-brand-orange/40'
                : 'bg-white/5 text-slate-300 border-white/10 hover:border-white/25'
            }`}
          >
            <DynamicIcon name={sector.iconName} className="w-3.5 h-3.5" />
            {name}
          </button>
        );
      })}
    </div>
  );
}

// ── Modal ────────────────────────────────────────────────────────────────────

interface CategoryModalProps {
  /** Category being edited, or null to create a new one. */
  category: Category | null;
  lang: Language;
  /** Preselects a sector when creating a category from within a sector's view. */
  initialSectorId?: number;
  onClose: () => void;
  onSaved: () => void;
}

export function CategoryModal({ category, lang, initialSectorId, onClose, onSaved }: CategoryModalProps) {
  const [form, setForm] = useState<FormState>(() =>
    category
      ? {
          nameEn:      category.nameEn,
          nameTr:      category.nameTr,
          shortDescEn: category.shortDescEn,
          shortDescTr: category.shortDescTr,
          imageUrl:    category.imageUrl,
          sectorIds:   category.sectorIds,
          sortOrder:   category.sortOrder,
          isActive:    category.isActive,
        }
      : { ...EMPTY_FORM, sectorIds: initialSectorId ? [initialSectorId] : [] }
  );
  const initialFormRef = useRef(form);
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialFormRef.current);
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState<string | null>(null);
  const { showToast } = useToast();

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const toggleSector = (sectorId: number) =>
    setForm(prev => ({
      ...prev,
      sectorIds: prev.sectorIds.includes(sectorId)
        ? prev.sectorIds.filter(id => id !== sectorId)
        : [...prev.sectorIds, sectorId],
    }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.nameEn.trim()) { setError(t(lang, 'form.requiredEnglishName')); return; }
    setSaving(true); setError(null);
    try {
      const payload = { ...form, nameEn: form.nameEn.trim(), nameTr: form.nameTr.trim() };

      const res = category
        ? await adminFetch(`/api/admin/categories/${category.id}`, {
            method: 'PUT', body: JSON.stringify(payload),
          })
        : await adminFetch('/api/admin/categories', {
            method: 'POST', body: JSON.stringify(payload),
          });

      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error ?? t(lang, 'common.saveFailed'));
        return;
      }
      showToast(category ? t(lang, 'toast.categoryUpdated') : t(lang, 'toast.categoryCreated'));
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
            <h2 className="font-bold text-white">{category ? t(lang, 'categories.editTitle') : t(lang, 'categories.addTitle')}</h2>
            {category && <span className="text-xs text-slate-500 font-mono">{category.slug}</span>}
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
                <input required className={INP} value={form.nameEn} onChange={e => set('nameEn', e.target.value)} placeholder={t(lang, 'form.englishNamePh')} />
              </div>
              <div>
                <label className={LBL}>{t(lang, 'form.nameTr')}</label>
                <input className={INP} value={form.nameTr} onChange={e => set('nameTr', e.target.value)} placeholder={t(lang, 'form.turkishNamePh')} />
              </div>
            </div>

            {/* Sectors */}
            <div>
              <label className={LBL}>{t(lang, 'categories.sectors')}</label>
              <SectorMultiSelect lang={lang} selected={form.sectorIds} onToggle={toggleSector} />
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
              {category ? t(lang, 'common.saveChanges') : t(lang, 'categories.createCategory')}
            </button>
          </div>
        </form>
      </>
      )}
    </ModalShell>
  );
}
