import React from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const VARIANT_STYLES = {
  success: {
    border: 'border-[#34c38f]/40',
    iconBg: 'bg-[#34c38f]/15 text-[#34c38f]',
    Icon: CheckCircle2,
  },
  info: {
    border: 'border-[#556ee6]/40',
    iconBg: 'bg-[#556ee6]/15 text-[#556ee6]',
    Icon: Info,
  },
  warning: {
    border: 'border-[#f1b44c]/40',
    iconBg: 'bg-[#f1b44c]/15 text-[#f1b44c]',
    Icon: AlertTriangle,
  },
  danger: {
    border: 'border-[#f46a6a]/40',
    iconBg: 'bg-[#f46a6a]/15 text-[#f46a6a]',
    Icon: AlertCircle,
  },
};

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useTheme();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const cfg = VARIANT_STYLES[toast.variant];
        const Icon = cfg.Icon;
        return (
          <div
            key={toast.id}
            className={`skote-card flex items-start gap-3 border ${cfg.border} p-3.5 shadow-lg`}
            role="status"
          >
            <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${cfg.iconBg}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-[#495057] dark:text-[#eff2f7]">{toast.title}</p>
              <p className="mt-0.5 text-[12px] text-[#74788d] dark:text-[#a6b0cf]">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label={`Dismiss ${toast.title}`}
              className="rounded p-1 text-[#74788d] hover:bg-[#f8f8fb] dark:text-[#a6b0cf] dark:hover:bg-[#32394e]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
