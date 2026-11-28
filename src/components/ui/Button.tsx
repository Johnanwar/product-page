import { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { cn } from 'lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    PropsWithChildren {
  variant?: ButtonVariant;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-black text-text-inverse hover:bg-black/90 disabled:bg-black/40',
  secondary:
    'border border-border bg-surface text-text hover:bg-bg-subtle disabled:opacity-50',
  ghost: 'bg-transparent text-text hover:bg-bg-subtle disabled:opacity-50',
};

export function Button({
  variant = 'primary',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex h-12 items-center justify-center rounded-md px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed',
        variants[variant],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
