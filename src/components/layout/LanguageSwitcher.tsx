import { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon } from 'components/ui/icons';
import { LOCALES } from 'constants/locale';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { LocaleCode } from 'types/i18n';
import { cn } from 'lib/cn';

export function LanguageSwitcher() {
  const { t, locale, setLocale } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className="inline-flex items-center gap-1.5 text-sm text-text"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('footer.language')}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span aria-hidden className="text-base leading-none">
          {current.flag}
        </span>
        <span>{t(current.labelKey)}</span>
        <ChevronDownIcon className={cn('opacity-70 transition', open && 'rotate-180')} />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute bottom-full end-0 z-20 mb-2 min-w-[9rem] overflow-hidden rounded-md border border-border bg-surface py-1 shadow-sm"
        >
          {LOCALES.map((item) => (
            <li key={item.code}>
              <button
                type="button"
                role="option"
                aria-selected={item.code === locale}
                className={cn(
                  'flex w-full items-center gap-2 px-3 py-2 text-start text-sm hover:bg-bg-subtle',
                  item.code === locale && 'font-semibold'
                )}
                onClick={() => {
                  setLocale(item.code as LocaleCode);
                  setOpen(false);
                }}
              >
                <span aria-hidden>{item.flag}</span>
                {t(item.labelKey)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
