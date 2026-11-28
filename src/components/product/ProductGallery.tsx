import {
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  useEffect,
  useState,
} from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  ShareIcon,
} from 'components/ui/icons';
import { GalleryImage } from 'features/product/types';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface ProductGalleryProps {
  images: GalleryImage[];
  alt: string;
  wishlistActive?: boolean;
  onToggleWishlist?: () => void;
}

export function ProductGallery({
  images,
  alt,
  wishlistActive = false,
  onToggleWishlist,
}: ProductGalleryProps) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [zooming, setZooming] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const leadSrc = images[0]?.src;

  useEffect(() => {
    if (index >= images.length) setIndex(0);
  }, [index, images.length]);

  // Color change puts the selected image first — show it on the main stage
  useEffect(() => {
    setIndex(0);
    setZooming(false);
  }, [leadSrc]);

  if (!images.length) {
    return (
      <div className="aspect-[4/5] w-full rounded-xl bg-bg-muted" aria-hidden />
    );
  }

  const current = images[index];

  const go = (next: number) => {
    const total = images.length;
    setIndex(((next % total) + total) % total);
    setZooming(false);
  };

  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setOrigin({ x, y });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(index + 1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(index - 1);
    }
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: alt, url });
      return;
    }
    await navigator.clipboard?.writeText(url);
  };

  return (
    <div className="flex w-full flex-col gap-5">
      <div
        className={cn(
          'relative overflow-hidden rounded-xl bg-bg-white outline-none',
          zooming ? 'cursor-zoom-out' : 'cursor-zoom-in'
        )}
        tabIndex={0}
        role="region"
        aria-label={alt}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setZooming(true)}
        onMouseLeave={() => setZooming(false)}
        onMouseMove={onMouseMove}
        onClick={() => setZooming((prev) => !prev)}
      >
        <div className="aspect-[4/5] w-full">
          <img
            key={current.id}
            src={current.src}
            alt={alt}
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-150 ease-out"
            style={{
              transform: zooming ? 'scale(1.75)' : 'scale(1)',
              transformOrigin: `${origin.x}% ${origin.y}%`,
            }}
          />
        </div>

        <div className="absolute end-3 top-3 z-10 flex flex-col gap-2">
          <GalleryIconButton label={t('common.share')} onClick={share}>
            <ShareIcon />
          </GalleryIconButton>
          <GalleryIconButton
            label={t('common.wishlist')}
            pressed={wishlistActive}
            onClick={onToggleWishlist}
          >
            <HeartIcon
              width={18}
              height={18}
              className={cn(wishlistActive && 'fill-current text-black')}
            />
          </GalleryIconButton>
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-3 end-3 z-10 flex flex-col gap-2">
            <GalleryIconButton
              label={t('product.prevImage')}
              onClick={() => go(index - 1)}
            >
              <ChevronLeftIcon />
            </GalleryIconButton>
            <GalleryIconButton
              label={t('product.nextImage')}
              onClick={() => go(index + 1)}
            >
              <ChevronRightIcon />
            </GalleryIconButton>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div
          className="flex gap-3 overflow-x-auto pb-1"
          role="tablist"
          aria-label={t('product.gallery')}
        >
          {images.map((image, thumbIndex) => {
            const selected = thumbIndex === index;
            return (
              <button
                key={image.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={t('product.viewImage', { index: thumbIndex + 1 })}
                onClick={() => {
                  setIndex(thumbIndex);
                  setZooming(false);
                }}
                className={cn(
                  'h-[5.25rem] w-[4.5rem] shrink-0 rounded-lg border p-1 transition sm:h-24 sm:w-20',
                  selected ? 'border-black' : 'border-transparent'
                )}
              >
                <span className="block h-full w-full overflow-hidden rounded-md bg-bg-muted">
                  <img
                    src={image.thumb}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function GalleryIconButton({
  label,
  onClick,
  pressed,
  children,
}: {
  label: string;
  onClick?: () => void;
  pressed?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={(event) => {
        event.stopPropagation();
        onClick?.();
      }}
      className="flex h-10 w-10 items-center justify-center rounded-lg bg-bg-muted text-text transition hover:bg-[#E8E8E8] sm:h-11 sm:w-11"
    >
      {children}
    </button>
  );
}
