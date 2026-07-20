import { useState, useEffect, useCallback } from 'react';
import {
  Inbox, RefreshCw, X, ChevronLeft, ChevronRight,
  Mail, Calendar, Tag, User, Loader2, Trash2,
} from 'lucide-react';
import { adminFetch } from '../../lib/adminApi';
import { useToast } from './Toast';
import { Language } from '../../types';
import { t } from '../../lib/adminTranslations';

// ── Types ────────────────────────────────────────────────────────────────────

type StatusValue = 'all' | 'new' | 'read' | 'replied' | 'archived';

interface Submission {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  ipAddress: string | null;
  submittedAt: string;
  readAt: string | null;
  product: { id: number; nameEn: string; nameTr: string } | null;
}

interface SubmissionsPage {
  submissions: Submission[];
  total: number;
  page: number;
  pages: number;
}

// ── Constants ────────────────────────────────────────────────────────────────

const STATUS_TABS: { value: StatusValue; key: string }[] = [
  { value: 'all',      key: 'status.all'      },
  { value: 'new',      key: 'status.new'      },
  { value: 'read',     key: 'status.read'     },
  { value: 'replied',  key: 'status.replied'  },
  { value: 'archived', key: 'status.archived' },
];

const STATUS_STYLE: Record<string, string> = {
  new:      'bg-blue-500/15 text-blue-300',
  read:     'bg-white/10 text-slate-300',
  replied:  'bg-emerald-500/15 text-emerald-300',
  archived: 'bg-amber-500/15 text-amber-300',
};

const ACTION_STATUSES = ['new', 'read', 'replied', 'archived'] as const;

// ── Helpers ──────────────────────────────────────────────────────────────────

function fmt(iso: string) {
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function fmtShort(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
}

function statusLabel(lang: Language, status: string) {
  return t(lang, `status.${status}`);
}

// ── Component ────────────────────────────────────────────────────────────────

export default function SubmissionsTab({ contentLang: lang }: { contentLang: Language }) {
  const [statusFilter, setStatusFilter] = useState<StatusValue>('all');
  const [page, setPage]                 = useState(1);
  const [data, setData]                 = useState<SubmissionsPage | null>(null);
  const [loading, setLoading]           = useState(true);
  const [selected, setSelected]         = useState<Submission | null>(null);
  const [updating, setUpdating]         = useState(false);
  const [deletingId, setDeletingId]     = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const { showToast } = useToast();

  // Load list
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20' });
      if (statusFilter !== 'all') params.set('status', statusFilter);
      const res  = await adminFetch(`/api/admin/submissions?${params}`);
      const json = await res.json();
      setData(json);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [statusFilter]);

  // Fetch full detail on selection (triggers auto-mark-as-read on server)
  const selectSubmission = async (s: Submission) => {
    setSelected(s);
    try {
      const res    = await adminFetch(`/api/admin/submissions/${s.id}`);
      const detail = await res.json();
      setSelected(detail);
      // Sync status in the list
      setData(prev =>
        prev
          ? { ...prev, submissions: prev.submissions.map(x => x.id === s.id ? { ...x, ...detail } : x) }
          : prev
      );
    } catch {
      // Fallback: keep list data shown
    }
  };

  const updateStatus = async (id: string, status: string) => {
    setUpdating(true);
    try {
      const res = await adminFetch(`/api/admin/submissions/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        showToast(t(lang, 'toast.statusUpdateFailed'), 'error');
        return;
      }
      const patch = (s: Submission) => s.id === id ? { ...s, status } : s;
      setData(prev => prev ? { ...prev, submissions: prev.submissions.map(patch) } : prev);
      setSelected(prev => prev?.id === id ? { ...prev, status } : prev);
      showToast(t(lang, `toast.markedAs.${status}`));
    } catch {
      showToast(t(lang, 'toast.statusNetworkError'), 'error');
    } finally {
      setUpdating(false);
    }
  };

  const deleteSubmission = async (id: string) => {
    setDeletingId(id);
    try {
      const res = await adminFetch(`/api/admin/submissions/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        showToast(t(lang, 'toast.submissionDeleteFailed'), 'error');
        return;
      }
      setData(prev =>
        prev
          ? { ...prev, submissions: prev.submissions.filter(s => s.id !== id), total: prev.total - 1 }
          : prev
      );
      setSelected(prev => prev?.id === id ? null : prev);
      showToast(t(lang, 'toast.submissionDeleted'));
    } catch {
      showToast(t(lang, 'toast.submissionDeleteNetworkError'), 'error');
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="flex h-full overflow-hidden">

      {/* ── List panel ────────────────────────────────────────── */}
      <div className={`flex flex-col min-w-0 ${selected ? 'hidden lg:flex lg:w-80 xl:w-96' : 'flex-1'}`}>

        {/* Header */}
        <div className="bg-navy-900 border-b border-white/10 px-5 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <Inbox className="w-5 h-5 text-slate-500" />
            <h1 className="font-bold text-white">{t(lang, 'submissions.title')}</h1>
            {data && (
              <span className="text-xs bg-white/10 text-slate-400 px-2 py-0.5 rounded-full font-medium">
                {data.total}
              </span>
            )}
          </div>
          <button
            onClick={load}
            title={t(lang, 'submissions.refresh')}
            className="p-1.5 hover:bg-white/10 rounded-lg transition text-slate-400 hover:text-white"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Status filter */}
        <div className="bg-navy-900 border-b border-white/10 px-5 py-2 flex gap-1 shrink-0 overflow-x-auto">
          {STATUS_TABS.map(s => (
            <button
              key={s.value}
              onClick={() => setStatusFilter(s.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                statusFilter === s.value
                  ? 'bg-brand-orange text-white shadow-sm shadow-brand-orange/20'
                  : 'text-slate-400 hover:bg-white/10'
              }`}
            >
              {t(lang, s.key)}
            </button>
          ))}
        </div>

        {/* List body */}
        <div className="flex-1 overflow-y-auto bg-navy-900">
          {loading ? (
            <div className="flex items-center justify-center gap-2 h-48 text-slate-400 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" /> {t(lang, 'common.loading')}
            </div>
          ) : !data?.submissions.length ? (
            <div className="flex flex-col items-center justify-center h-48 text-slate-400">
              <Inbox className="w-10 h-10 mb-3 opacity-30" />
              <p className="text-sm">{t(lang, 'submissions.empty')}</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {data.submissions.map(s => (
                <div
                  key={s.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => selectSubmission(s)}
                  onKeyDown={(e) => { if (e.key === 'Enter') selectSubmission(s); }}
                  className={`group w-full text-left px-5 py-4 hover:bg-white/5 transition-all cursor-pointer ${
                    selected?.id === s.id ? 'bg-brand-orange/10 border-l-2 border-brand-orange' : 'border-l-2 border-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider ${STATUS_STYLE[s.status] ?? 'bg-white/10 text-slate-400'}`}>
                          {statusLabel(lang, s.status)}
                        </span>
                        {s.status === 'new' && (
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                        )}
                      </div>
                      <div className="font-semibold text-sm text-white truncate">{s.fullName}</div>
                      <div className="text-xs text-slate-500 truncate">{s.email}</div>
                      <div className="text-xs text-slate-300 mt-0.5 truncate">{s.subject}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <div className="text-[10px] text-slate-400 mt-1">{fmtShort(s.submittedAt)}</div>
                      {confirmDeleteId === s.id ? (
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => deleteSubmission(s.id)}
                            disabled={deletingId === s.id}
                            className="px-2 py-1 text-[10px] font-bold bg-red-500 text-white rounded-md hover:bg-red-600 disabled:opacity-50 transition"
                          >
                            {deletingId === s.id ? <Loader2 className="w-3 h-3 animate-spin" /> : t(lang, 'common.delete')}
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1 text-[10px] font-bold bg-white/10 text-slate-300 rounded-md hover:bg-white/15 transition"
                          >
                            {t(lang, 'common.no')}
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => { e.stopPropagation(); setConfirmDeleteId(s.id); }}
                          title={t(lang, 'common.delete')}
                          className="p-1 text-slate-300 hover:text-red-500 hover:bg-red-500/10 rounded-md transition opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {data && data.pages > 1 && (
          <div className="bg-navy-900 border-t border-white/10 px-5 py-3 flex items-center justify-between shrink-0">
            <span className="text-xs text-slate-400">{t(lang, 'common.page')} {page} {t(lang, 'common.of')} {data.pages}</span>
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
      </div>

      {/* ── Detail panel ──────────────────────────────────────── */}
      {selected ? (
        <div className="flex-1 bg-navy-900 border-l border-white/10 flex flex-col min-w-0">

          {/* Detail header */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between shrink-0">
            <button
              onClick={() => setSelected(null)}
              className="flex items-center gap-1 text-sm text-slate-400 hover:text-white transition lg:hidden"
            >
              <ChevronLeft className="w-4 h-4" /> {t(lang, 'submissions.back')}
            </button>
            <h2 className="font-bold text-white">{t(lang, 'submissions.messageDetail')}</h2>
            <button
              onClick={() => setSelected(null)}
              className="p-1.5 hover:bg-white/10 rounded-lg transition"
            >
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          {/* Detail body */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">

            {/* Meta info */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="font-semibold text-white text-sm">{selected.fullName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <a
                  href={`mailto:${selected.email}`}
                  className="text-emerald-400 hover:underline text-sm"
                >
                  {selected.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {fmt(selected.submittedAt)}
              </div>
              {selected.product && (
                <div className="flex items-center gap-2 text-xs">
                  <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="bg-white/10 text-slate-300 px-2 py-0.5 rounded-md font-medium">
                    {lang === 'tr' ? (selected.product.nameTr || selected.product.nameEn) : selected.product.nameEn}
                  </span>
                </div>
              )}
            </div>

            <hr className="border-white/10" />

            {/* Subject */}
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">{t(lang, 'submissions.subject')}</div>
              <div className="font-semibold text-white">{selected.subject}</div>
            </div>

            {/* Message */}
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">{t(lang, 'submissions.message')}</div>
              <div className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed bg-white/5 rounded-xl p-4 border border-white/10">
                {selected.message}
              </div>
            </div>

          </div>

          {/* Actions footer */}
          <div className="px-6 py-4 border-t border-white/10 bg-white/5 shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-slate-500 font-medium">{t(lang, 'submissions.statusLabel')}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${STATUS_STYLE[selected.status] ?? 'bg-white/10 text-slate-300'}`}>
                {statusLabel(lang, selected.status)}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {ACTION_STATUSES.filter(s => s !== selected.status).map(s => (
                <button
                  key={s}
                  onClick={() => updateStatus(selected.id, s)}
                  disabled={updating}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/5 text-slate-300 border border-white/10 hover:border-white/20 hover:bg-white/10 disabled:opacity-50 transition capitalize shadow-sm"
                >
                  {updating ? <Loader2 className="w-3 h-3 animate-spin inline mr-1" /> : null}
                  {t(lang, `mark.${s}`)}
                </button>
              ))}
              <a
                href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-brand-orange text-white hover:bg-brand-orange-hover transition flex items-center gap-1.5 shadow-sm"
              >
                <Mail className="w-3 h-3" /> {t(lang, 'submissions.replyByEmail')}
              </a>

              {confirmDeleteId === selected.id ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">{t(lang, 'submissions.deleteConfirm')}</span>
                  <button
                    onClick={() => deleteSubmission(selected.id)}
                    disabled={deletingId === selected.id}
                    className="px-3 py-1.5 text-xs font-bold bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 transition"
                  >
                    {deletingId === selected.id ? <Loader2 className="w-3 h-3 animate-spin inline" /> : t(lang, 'common.confirm')}
                  </button>
                  <button
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-3 py-1.5 text-xs font-bold bg-white/5 text-slate-300 border border-white/10 rounded-lg hover:bg-white/10 transition"
                  >
                    {t(lang, 'common.cancel')}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmDeleteId(selected.id)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/5 border border-white/10 text-red-400 hover:border-red-400/40 hover:bg-red-500/10 transition flex items-center gap-1.5 shadow-sm"
                >
                  <Trash2 className="w-3 h-3" /> {t(lang, 'common.delete')}
                </button>
              )}
            </div>
          </div>

        </div>
      ) : (
        /* Empty state when no submission selected */
        <div className="hidden lg:flex flex-1 items-center justify-center text-slate-300">
          <div className="text-center space-y-2">
            <Inbox className="w-12 h-12 mx-auto opacity-30" />
            <p className="text-sm">{t(lang, 'submissions.selectPrompt')}</p>
          </div>
        </div>
      )}

    </div>
  );
}
