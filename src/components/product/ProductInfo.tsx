interface ProductInfoProps {
  brand?: string;
  title: string;
}

export function ProductInfo({ brand, title }: ProductInfoProps) {
  return (
    <div className="space-y-2">
      {brand && (
        <p className="text-sm font-regular text-text-secondary">{brand}</p>
      )}
      <h1 className="text-sm font-medium leading-tight text-text-heading lg:text-4xl lg:font-semibold">
        {title}
      </h1>
    </div>
  );
}
