import { useMemo, useState } from 'react';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { stripHtml } from 'features/product/utils/stripHtml';
import { sanitizeHtml } from 'lib/sanitizeHtml';

interface ProductDescriptionProps {
  html: string;
  collapsedLength?: number;
}

export function ProductDescription({
  html,
  collapsedLength = 160,
}: ProductDescriptionProps) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const plain = useMemo(() => stripHtml(html), [html]);
  const safeHtml = useMemo(() => sanitizeHtml(html), [html]);
  const needsTruncate = plain.length > collapsedLength;
  const preview = needsTruncate
    ? `${plain.slice(0, collapsedLength).trim()}...`
    : plain;

  return (
    <div className="space-y-2 border-t border-dashed border-border pt-5">
      <h2 className="text-sm font-semibold text-text">{t('product.description')}</h2>

      {expanded ? (
        <div
          className="text-sm font-regular leading-relaxed text-text-secondary [&_a]:underline [&_li]:my-1 [&_p]:my-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:ps-5"
          dangerouslySetInnerHTML={{ __html: safeHtml || preview }}
        />
      ) : (
        <p className="text-sm font-regular leading-relaxed text-text-secondary">
          {preview}
        </p>
      )}

      {needsTruncate && (
        <button
          type="button"
          className="text-sm font-semibold text-text"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? t('common.seeLess') : t('common.seeMore')}
        </button>
      )}
    </div>
  );
}
