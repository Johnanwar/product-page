import { AppLink } from 'components/ui/AppLink';

export interface FooterLink {
  label: string;
  to: string;
}

interface FooterLinkGroupProps {
  title: string;
  links: FooterLink[];
}

export function FooterLinkGroup({ title, links }: FooterLinkGroupProps) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold text-text sm:text-base">{title}</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <AppLink
              to={link.to}
              className="text-sm text-text-secondary no-underline transition-colors hover:text-text"
            >
              {link.label}
            </AppLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
