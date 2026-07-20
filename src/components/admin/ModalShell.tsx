import { useEffect, useState, ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  isDirty: boolean;
  onClose: () => void;
  maxWidth?: string;
  children: (requestClose: () => void) => ReactNode;
}

export function ModalShell({ isDirty, onClose, maxWidth = 'max-w-3xl', children }: Props) {
  const [confirmingClose, setConfirmingClose] = useState(false);

  const requestClose = () => {
    if (isDirty) setConfirmingClose(true);
    else onClose();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDirty]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center overflow-y-auto p-4"
      onMouseDown={e => { if (e.target === e.currentTarget) requestClose(); }}
    >
      <div className={`relative bg-navy-900 border border-white/10 rounded-2xl shadow-2xl w-full ${maxWidth} my-8`}>
        {children(requestClose)}

        {confirmingClose && (
          <div className="absolute inset-0 z-10 bg-navy-900/95 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center gap-4 p-6 text-center">
            <AlertTriangle className="w-8 h-8 text-amber-500" />
            <div>
              <p className="font-semibold text-white">Discard unsaved changes?</p>
              <p className="text-sm text-slate-400 mt-1">Your edits haven't been saved.</p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmingClose(false)}
                className="px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-white/10 rounded-lg transition"
              >
                Keep Editing
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-semibold bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
              >
                Discard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
