import { FormEvent, useState } from 'react';
import { ChevronRightIcon } from 'components/ui/icons';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

export function NewsletterForm() {
  const { t, dir } = useTranslation();
  const [email, setEmail] = useState('');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setEmail('');
  };

  return (
    <form onSubmit={onSubmit} className="w-full max-w-sm">
      <div className="flex items-end gap-2 border-b border-text">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t('footer.newsletterPlaceholder')}
          className="w-full border-0 bg-transparent p-0 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-0"
          aria-label={t('footer.newsletterPlaceholder')}
        />
        <button
          type="submit"
          className="flex h-9 w-9 shrink-0 items-center rounded-md justify-center bg-black text-text-inverse"
          aria-label={t('footer.subscribe')}
        >
          <ChevronRightIcon className={dir === 'rtl' ? 'rotate-180' : undefined} />
        </button>
      </div>
    </form>
  );
}
