import { PropsWithChildren, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useLocaleStore } from 'features/i18n/store/localeStore';

function DocumentLocaleSync({ children }: PropsWithChildren) {
  const locale = useLocaleStore((state) => state.locale);
  const dir = useLocaleStore((state) => state.dir);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return <>{children}</>;
}

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <BrowserRouter>
      <DocumentLocaleSync>{children}</DocumentLocaleSync>
    </BrowserRouter>
  );
}
