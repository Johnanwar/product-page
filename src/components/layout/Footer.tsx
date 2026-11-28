import { BrandLogo } from 'components/layout/BrandLogo';
import { CurrencySwitcher } from 'components/layout/CurrencySwitcher';
import { FooterLinkGroup } from 'components/layout/FooterLinkGroup';
import { LanguageSwitcher } from 'components/layout/LanguageSwitcher';
import { NewsletterForm } from 'components/layout/NewsletterForm';
import { SocialLinks } from 'components/layout/SocialLinks';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function Footer() {
  const { t } = useTranslation();

  const shopLinks = [
    { label: t('footer.myAccount'), to: '/account' },
    { label: t('footer.login'), to: '/login' },
    { label: t('footer.wishlist'), to: '/wishlist' },
    { label: t('footer.cart'), to: '/cart' },
  ];

  const informationLinks = [
    { label: t('footer.shippingPolicy'), to: '/shipping-policy' },
    { label: t('footer.returns'), to: '/returns' },
    { label: t('footer.cookies'), to: '/cookies' },
    { label: t('footer.faq'), to: '/faq' },
  ];

  const companyLinks = [
    { label: t('footer.about'), to: '/about' },
    { label: t('footer.privacy'), to: '/privacy' },
    { label: t('footer.terms'), to: '/terms' },
    { label: t('footer.contact'), to: '/contact' },
  ];

  return (
    <footer className="bg-bg-muted text-text">
      <div className="mx-auto max-w-container px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4 lg:gap-8">
          <div className="col-span-2 flex flex-col items-center gap-6 sm:items-start lg:col-span-1">
            <BrandLogo className="self-center sm:self-start" />
            <NewsletterForm />
            <SocialLinks />
          </div>

          <FooterLinkGroup title={t('footer.shop')} links={shopLinks} />
          <FooterLinkGroup
            title={t('footer.information')}
            links={informationLinks}
          />
          <div className="col-span-2 lg:col-span-1">
            <FooterLinkGroup title={t('footer.company')} links={companyLinks} />
          </div>
        </div>

        <div className="mt-12 border-t border-dashed border-border pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-text-secondary sm:text-sm">
              {t('footer.copyright')}
            </p>
            <div className="flex items-center gap-5">
              <LanguageSwitcher />
              <CurrencySwitcher />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
