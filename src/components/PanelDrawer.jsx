import { X } from 'lucide-react';

export default function PanelDrawer({ open, title, subtitle, badge, onClose, children, wide = false }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/25 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className={`flex max-h-[86vh] w-full flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/92 shadow-[0_28px_80px_-20px_rgba(15,23,42,0.28)] backdrop-blur-xl ${
          wide ? 'max-w-5xl' : 'max-w-3xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 bg-slate-50/70 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {badge && (
                <span className="rounded-full bg-rose-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-700 ring-1 ring-rose-200">
                  {badge}
                </span>
              )}
              <h2 className="truncate text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                {title}
              </h2>
            </div>
            {subtitle && <p className="mt-1 text-xs text-slate-500 sm:text-sm">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-rose-400 hover:text-slate-900"
            aria-label="Close panel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 text-slate-700 sm:px-6">{children}</div>
      </div>
    </div>
  );
}
