import { AnchorHTMLAttributes, PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';

const isExternalHref = (href: string) =>
  /^(https?:|mailto:|tel:)/i.test(href);

export interface AppLinkProps
  extends PropsWithChildren,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

/** Internal paths use React Router Link; external/mailto stay as anchors. */
export function AppLink({ to, children, ...rest }: AppLinkProps) {
  if (isExternalHref(to)) {
    return (
      <a href={to} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} {...rest}>
      {children}
    </Link>
  );
}
