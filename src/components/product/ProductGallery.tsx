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
import { GalleryImage } from 'features/product/data/mainProduct';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { cn } from 'lib/cn';

interface ProductGalleryProps {
  images: GalleryImage[];
  alt: string;
}

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [zooming, setZooming] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (index >= images.length) setIndex(0);
  }, [index, images.length]);

  if (!images.length) {
    return (
      <div className="aspect-[4/5] w-full rounded-lg bg-bg-soft" aria-hidden />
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
    <div className="flex w-full flex-col gap-4">
      <div
        className="flex items-stretch gap-3 outline-none"
        tabIndex={0}
        role="region"
        aria-label={alt}
        onKeyDown={onKeyDown}
      >
        {/* Main image — controls are outside, on the right */}
        <div
          className={cn(
            'relative min-w-0 flex-1 overflow-hidden rounded-lg bg-[#F5F5F5]',
            zooming ? 'cursor-zoom-out' : 'cursor-zoom-in'
          )}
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
        </div>

        {/* Right action column — not overlaid on the image */}
        <div className="flex w-11 shrink-0 flex-col justify-between py-1 sm:w-12">
          <div className="flex flex-col gap-2">
            <GalleryIconButton label={t('common.share')} onClick={share}>
              <ShareIcon />
            </GalleryIconButton>
            <GalleryIconButton label={t('common.wishlist')}>
              <HeartIcon width={18} height={18} />
            </GalleryIconButton>
          </div>

          {images.length > 1 && (
            <div className="flex flex-col gap-2">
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
                  'h-[5.5rem] w-[4.25rem] shrink-0 overflow-hidden rounded-lg bg-[#F5F5F5] transition sm:h-24 sm:w-20',
                  selected ? 'ring-2 ring-black ring-offset-1' : 'ring-1 ring-border'
                )}
              >
                <img
                  src={image.thumb}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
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
  children,
}: {
  label: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-md bg-[#F3F3F3] text-text transition hover:bg-[#E8E8E8] sm:h-11 sm:w-11"
    >
      {children}
    </button>
  );
}
