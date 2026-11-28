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
      <h1 className="text-2xl font-semibold leading-tight text-text sm:text-3xl">
        {title}
      </h1>
    </div>
  );
}
