import { StarIcon } from 'components/ui/icons';
import { cn } from 'lib/cn';

interface StarRatingProps {
  value: number;
  max?: number;
  size?: number;
  className?: string;
}

export function StarRating({
  value,
  max = 5,
  size = 14,
  className,
}: StarRatingProps) {
  return (
    <div className={cn('inline-flex items-center gap-0.5 text-rating', className)}>
      {Array.from({ length: max }, (_, index) => (
        <StarIcon
          key={index}
          width={size}
          height={size}
          className={index < Math.round(value) ? 'text-rating' : 'text-border'}
        />
      ))}
    </div>
  );
}
