import { PropsWithChildren, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { Toast } from 'components/ui/Toast';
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
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <DocumentLocaleSync>
          {children}
          <Toast />
        </DocumentLocaleSync>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
