import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { ICON_MAP, ICON_IDS, iconLabel, resolveIconId, type IconId } from '../../lib/iconMap';

interface IconPickerProps {
  value: string;
  onChange: (iconId: IconId) => void;
  placeholder?: string;
}

/**
 * Searchable Lucide icon picker. Only ever emits a valid IconId — selection
 * is driven entirely by clicking a rendered icon from ICON_MAP, never by
 * free text, so an invalid icon can't be saved.
 */
export function IconPicker({ value, onChange, placeholder }: IconPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = resolveIconId(value);
  const SelectedIcon = ICON_MAP[selected];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    searchRef.current?.focus();
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const filtered = ICON_IDS.filter(id => id.includes(query.trim().toLowerCase()));

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => { setOpen(o => !o); setQuery(''); }}
        className="w-full flex items-center gap-3 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white hover:border-white/20 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
      >
        <div className="w-7 h-7 rounded-md bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
          <SelectedIcon className="w-4 h-4 text-slate-300" />
        </div>
        <span className="flex-1 text-left truncate">{iconLabel(selected)}</span>
        <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-20 mt-2 w-full min-w-72 bg-navy-800 border border-white/10 rounded-lg shadow-2xl overflow-hidden">
          <div className="p-2 border-b border-white/10">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={placeholder ?? 'Search icons...'}
                className="w-full pl-8 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 transition-all"
              />
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto p-2 grid grid-cols-5 gap-1.5">
            {filtered.length === 0 ? (
              <p className="col-span-5 text-center text-xs text-slate-500 py-4">No icons match "{query}"</p>
            ) : (
              filtered.map(id => {
                const Icon = ICON_MAP[id];
                const isSelected = id === selected;
                return (
                  <button
                    key={id}
                    type="button"
                    title={iconLabel(id)}
                    onClick={() => { onChange(id); setOpen(false); }}
                    className={`flex flex-col items-center gap-1 p-2 rounded-lg transition ${
                      isSelected
                        ? 'bg-brand-orange/15 text-brand-orange ring-1 ring-brand-orange/40'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                    <span className="text-[9px] font-medium leading-none truncate w-full text-center">{id}</span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
