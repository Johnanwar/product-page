import { useEffect } from 'react';
import { AppLink } from 'components/ui/AppLink';
import { CloseIcon } from 'components/ui/icons';
import { useUiStore } from 'features/ui/store/uiStore';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

const TOAST_MS = 4500;

export function Toast() {
  const { t } = useTranslation();
  const toast = useUiStore((state) => state.toast);
  const hideToast = useUiStore((state) => state.hideToast);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => hideToast(), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toast, hideToast]);

  if (!toast) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4 sm:bottom-6"
      role="status"
      aria-live="polite"
    >
      <div className="pointer-events-auto flex max-w-md items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 shadow-lg">
        <p className="text-sm font-medium text-text">{toast.message}</p>
        {toast.actionLabel && toast.actionTo && (
          <AppLink
            to={toast.actionTo}
            className="shrink-0 text-sm font-semibold text-text underline underline-offset-2"
            onClick={hideToast}
          >
            {toast.actionLabel}
          </AppLink>
        )}
        <button
          type="button"
          className="ms-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-text-muted hover:bg-bg-subtle hover:text-text"
          aria-label={t('common.closeMenu')}
          onClick={hideToast}
        >
          <CloseIcon width={14} height={14} />
        </button>
      </div>
    </div>
  );
}
