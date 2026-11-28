import { AppLink } from 'components/ui/AppLink';
import { cn } from 'lib/cn';

interface BrandLogoProps {
  className?: string;
  align?: 'start' | 'center';
}

export function BrandLogo({ className, align = 'start' }: BrandLogoProps) {
  return (
    <AppLink
      to="/"
      className={cn(
        'inline-flex leading-none no-underline',
        align === 'center' && 'justify-center',
        className
      )}
      aria-label="John Lewis & Partners"
    >
      <img
        src={`${process.env.PUBLIC_URL}/images/logo/logo.svg`}
        alt="John Lewis & Partners"
        width={170}
        height={33}
        className="h-8 w-auto sm:h-[33px]"
      />
    </AppLink>
  );
}
