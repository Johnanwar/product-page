import { useEffect, useRef, useState } from 'react';
import {
  FacebookLegacyIcon,
  FacebookShareButton,
  WhatsappLegacyIcon,
  WhatsappShareButton,
  XLegacyIcon,
  XShareButton,
} from 'react-share';
import { ShareIcon } from 'components/ui/icons';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface ProductShareMenuProps {
  title: string;
  url: string;
  className?: string;
}

export function ProductShareMenu({
  title,
  url,
  className,
}: ProductShareMenuProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const copyLink = async () => {
    try {
      await navigator.clipboard?.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const itemClass =
    'flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-start text-sm font-medium text-text transition hover:bg-bg-subtle';

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        type="button"
        aria-label={t('common.share')}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={(event) => {
          event.stopPropagation();
          setOpen((prev) => !prev);
        }}
        className="flex h-10 w-10 items-center justify-center rounded-lg bg-bg-muted text-text transition hover:bg-[#E8E8E8] sm:h-11 sm:w-11"
      >
        <ShareIcon />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t('common.share')}
          className="absolute end-0 top-[calc(100%+0.5rem)] z-20 w-48 rounded-lg border border-border bg-surface p-1.5 shadow-lg"
          onClick={(event) => event.stopPropagation()}
        >
          <WhatsappShareButton
            url={url}
            message={title}
            className={itemClass}
            onClick={() => setOpen(false)}
          >
            <WhatsappLegacyIcon size={18} round />
            <span>{t('product.shareWhatsapp')}</span>
          </WhatsappShareButton>

          <FacebookShareButton
            url={url}
            className={itemClass}
            onClick={() => setOpen(false)}
          >
            <FacebookLegacyIcon size={18} round />
            <span>{t('product.shareFacebook')}</span>
          </FacebookShareButton>

          <XShareButton
            url={url}
            text={title}
            className={itemClass}
            onClick={() => setOpen(false)}
          >
            <XLegacyIcon size={18} round />
            <span>{t('product.shareX')}</span>
          </XShareButton>

          <button
            type="button"
            role="menuitem"
            className={itemClass}
            onClick={copyLink}
          >
            <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-bg-muted text-[10px] font-semibold">
              URL
            </span>
            <span>{copied ? t('product.linkCopied') : t('product.copyLink')}</span>
          </button>
        </div>
      )}
    </div>
  );
}
