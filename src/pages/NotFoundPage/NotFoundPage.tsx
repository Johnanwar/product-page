import { Footer, Header, PromoBanner } from 'components/layout';
import { AppLink } from 'components/ui/AppLink';
import { Button } from 'components/ui/Button';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function NotFoundPage() {
  const { t, locale, dir } = useTranslation();

  return (
    <div
      className="flex min-h-screen flex-col bg-bg text-text"
      data-locale={locale}
      data-dir={dir}
    >
      <PromoBanner />
      <Header />

      <main className="relative flex flex-1 flex-col overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-bg-muted)_0%,transparent_55%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg-subtle to-transparent"
          aria-hidden
        />

        <div className="relative mx-auto flex w-full max-w-container flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-text-muted">
            {t('common.brand')}
          </p>

          <p
            className="select-none text-[clamp(5.5rem,18vw,9rem)] font-semibold leading-none tracking-tight text-bg-muted"
            aria-hidden
          >
            {t('notFound.code')}
          </p>

          <h1 className="-mt-6 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            {t('notFound.title')}
          </h1>
          <p className="mt-4 max-w-md text-base font-regular leading-relaxed text-text-secondary sm:text-lg">
            {t('notFound.message')}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <AppLink to="/" className="no-underline">
              <Button variant="primary">{t('notFound.backHome')}</Button>
            </AppLink>
            <AppLink to="/" className="no-underline">
              <Button variant="secondary">{t('cart.emptyCta')}</Button>
            </AppLink>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
