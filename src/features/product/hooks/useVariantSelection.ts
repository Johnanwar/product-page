import { useEffect, useMemo, useState } from 'react';
import {
  findVariant,
  isOptionAvailable,
  isProductAvailable,
  isVariantAvailable,
} from 'features/product/utils/availability';
import { resolvePrice } from 'features/product/utils/price';
import { Product } from 'features/product/types';

export function useVariantSelection(
  product: Product | undefined,
  initialSelected?: Record<string, string>
) {
  const [selected, setSelected] = useState<Record<string, string>>(
    initialSelected ?? {}
  );
  const [quantity, setQuantity] = useState(1);
  const [productId, setProductId] = useState<string | null>(null);

  useEffect(() => {
    if (!product || !initialSelected) return;
    if (productId === product.id) return;
    setSelected(initialSelected);
    setQuantity(1);
    setProductId(product.id);
  }, [product, initialSelected, productId]);

  const selectedVariant = useMemo(
    () => (product ? findVariant(product, selected) : null),
    [product, selected]
  );

  const price = useMemo(
    () => (product ? resolvePrice(product, selectedVariant) : null),
    [product, selectedVariant]
  );

  const selectedColorImage = useMemo(() => {
    if (!product) return null;
    const colorVar = product.variations.find((item) => item.name === 'color');
    const colorName = selected.color;
    if (!colorVar || !colorName || colorVar.type === 'color') return null;
    return colorVar.props.find((prop) => prop.name === colorName)?.value ?? null;
  }, [product, selected.color]);

  const isComplete = Boolean(
    product &&
      product.variations.every((variation) => Boolean(selected[variation.name]))
  );

  const requiresVariant = Boolean(product?.variants.length);

  const canAddToCart = Boolean(
    product &&
      isComplete &&
      isProductAvailable(product) &&
      quantity > 0 &&
      (!requiresVariant ||
        (selectedVariant && isVariantAvailable(product, selectedVariant)))
  );

  const setOption = (name: string, value: string) => {
    setSelected((prev) => ({ ...prev, [name]: value }));
  };

  const checkOption = (name: string, value: string) => {
    if (!product) return false;
    return isOptionAvailable(product, selected, name, value);
  };

  return {
    selected,
    setOption,
    quantity,
    setQuantity,
    selectedVariant,
    price,
    selectedColorImage,
    isComplete,
    canAddToCart,
    checkOption,
  };
}
