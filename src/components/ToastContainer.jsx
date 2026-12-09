import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export default function ToastContainer({ toasts, onDismiss }) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)]"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error'
            ? AlertCircle
            : toast.type === 'info'
              ? Info
              : CheckCircle2;

        const iconColor =
          toast.type === 'error'
            ? 'text-rose-500'
            : toast.type === 'info'
              ? 'text-indigo-500'
              : 'text-emerald-500';

        return (
          <div
            key={toast.id}
            className="flex items-center gap-2.5 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-xs font-medium text-stone-800 shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 animate-slide-up"
          >
            <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} />
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="rounded p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Bildirimi kapat"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
