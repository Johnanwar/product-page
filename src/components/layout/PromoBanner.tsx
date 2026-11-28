import { useCountdown } from 'hooks/useCountdown';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

const PROMO_SECONDS = 20 * 60 + 40;

export function PromoBanner() {
  const { t } = useTranslation();
  const time = useCountdown(PROMO_SECONDS);

  return (
    <div className="bg-promo text-text-inverse">
      <div className="mx-auto flex max-w-container items-center justify-center gap-2 px-3 py-2.5 text-center sm:gap-3 sm:px-4">
        <p className="text-[0.7rem] font-medium leading-snug sm:text-sm">
          {t('promo.message')}
        </p>
        <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 text-[0.7rem] font-semibold tabular-nums sm:text-xs">
          {time}
        </span>
      </div>
    </div>
  );
}
