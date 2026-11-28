import { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon } from 'components/ui/icons';
import { useMoney } from 'features/currency/hooks/useMoney';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { CurrencyCode } from 'types/currency';
import { cn } from 'lib/cn';

export function CurrencySwitcher() {
  const { t } = useTranslation();
  const { currency, setCurrency, options } = useMoney();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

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
        aria-label={t('footer.currency')}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{currency}</span>
        <ChevronDownIcon className={cn('opacity-70 transition', open && 'rotate-180')} />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute bottom-full end-0 z-20 mb-2 min-w-[8rem] overflow-hidden rounded-md border border-border bg-surface py-1 shadow-sm"
        >
          {options.map((item) => (
            <li key={item.code}>
              <button
                type="button"
                role="option"
                aria-selected={item.code === currency}
                className={cn(
                  'flex w-full items-center gap-2 px-3 py-2 text-start text-sm hover:bg-bg-subtle',
                  item.code === currency && 'font-semibold'
                )}
                onClick={() => {
                  setCurrency(item.code as CurrencyCode);
                  setOpen(false);
                }}
              >
                <span>{item.symbol}</span>
                {item.code}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
