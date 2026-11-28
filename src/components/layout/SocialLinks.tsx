import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  XIcon,
} from 'components/ui/icons';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

const links = [
  { key: 'facebook', href: '#', Icon: FacebookIcon },
  { key: 'instagram', href: '#', Icon: InstagramIcon },
  { key: 'twitter', href: '#', Icon: XIcon },
  { key: 'email', href: 'mailto:', Icon: MailIcon },
] as const;

export function SocialLinks() {
  const { t } = useTranslation();

  return (
    <ul className="flex items-center gap-3">
      {links.map(({ key, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            aria-label={t(`footer.social.${key}`)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors hover:bg-bg-subtle"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
