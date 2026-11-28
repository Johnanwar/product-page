import { HTMLAttributes, PropsWithChildren } from 'react';
import { cn } from 'lib/cn';

export type BadgeVariant = 'neutral' | 'outline' | 'success' | 'danger';

export interface BadgeProps
  extends PropsWithChildren,
    HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variants: Record<BadgeVariant, string> = {
  neutral: 'border-transparent bg-bg-muted text-text-secondary',
  outline: 'border-border bg-surface text-text-secondary',
  success: 'border-transparent bg-bg-soft text-text',
  danger: 'border-border bg-bg-subtle text-text-muted',
};

export function Badge({
  children,
  variant = 'neutral',
  className,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium tracking-wide',
        variants[variant],
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
