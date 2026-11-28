import { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from 'components/layout/Breadcrumbs';
import { ProductActions } from 'components/product/ProductActions';
import { ProductDescription } from 'components/product/ProductDescription';
import { ProductGallery } from 'components/product/ProductGallery';
import { ProductInfo } from 'components/product/ProductInfo';
import { ProductPrice } from 'components/product/ProductPrice';
import { QuantitySelector } from 'components/product/QuantitySelector';
import { VariationSelector } from 'components/product/VariationSelector';
import { Skeleton } from 'components/ui/Skeleton';
import { useCartStore } from 'features/cart/store/cartStore';
import {
  getDefaultSelection,
  getProductBrand,
  getProductRating,
} from 'features/product/api/product.mapper';
import { useProduct } from 'features/product/hooks/useProduct';
import { useVariantSelection } from 'features/product/hooks/useVariantSelection';
import {
  isProductAvailable,
  isVariantAvailable,
} from 'features/product/utils/availability';
import { buildGalleryImages } from 'features/product/utils/gallery';
import { useTranslation } from 'features/i18n/hooks/useTranslation';
import { useUiStore } from 'features/ui/store/uiStore';
import { useWishlistStore } from 'features/wishlist/store/wishlistStore';

export function ProductDetailsSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: product, isLoading, isError } = useProduct();
  const defaultSelection = useMemo(
    () => (product ? getDefaultSelection(product) : undefined),
    [product]
  );
  const selection = useVariantSelection(product, defaultSelection);
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useUiStore((state) => state.showToast);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const wishlistActive = useWishlistStore((state) =>
    product ? state.items.some((item) => item.productId === product.id) : false
  );
  const [showValidation, setShowValidation] = useState(false);

  const gallery = useMemo(
    () =>
      product
        ? buildGalleryImages(product, selection.selectedColorImage)
        : [],
    [product, selection.selectedColorImage]
  );

  if (isLoading) {
    return (
      <div className="grid gap-8 md:grid-cols-2 md:gap-8 lg:gap-12">
        <Skeleton className="aspect-[4/5] w-full rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-10 w-4/5" />
          <Skeleton className="h-6 w-52" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !product || !selection.price) {
    return <Navigate to="/404" replace />;
  }

  const brand = getProductBrand(product, t('product.brandFallback'));
  const rating = getProductRating(product);
  const inStock = selection.selectedVariant
    ? isVariantAvailable(product, selection.selectedVariant)
    : isProductAvailable(product);

  const crumbs = [
    { label: t('breadcrumb.home'), to: '/' },
    ...product.categories.slice(0, 2).map((category) => ({
      label: category.name,
      to: `/collections/${category.slug}`,
    })),
    { label: product.name },
  ];

  const buildCartItem = () => {
    if (!selection.canAddToCart || !selection.price) {
      setShowValidation(true);
      return null;
    }

    if (product.variants.length > 0 && !selection.selectedVariant) {
      setShowValidation(true);
      return null;
    }

    const stockCap = selection.selectedVariant?.quantity ?? product.quantity;
    const maxQuantity = product.track_stock ? stockCap : 99;

    return {
      productId: product.id,
      variantId: selection.selectedVariant?.id ?? null,
      slug: product.slug,
      name: product.name,
      image: selection.selectedColorImage || product.thumb,
      unitPrice: selection.price.payable,
      compareAtPrice: selection.price.onSale
        ? selection.price.regular
        : undefined,
      quantity: selection.quantity,
      maxQuantity,
      selectedVariations: selection.selected,
    };
  };

  const handleAdd = () => {
    const item = buildCartItem();
    if (!item) return;

    addItem(item);
    setShowValidation(false);
    showToast({
      message: t('product.addedToCart'),
      actionLabel: t('cart.viewCart'),
      actionTo: '/cart',
    });
  };

  const handleCheckout = () => {
    const item = buildCartItem();
    if (!item) return;

    addItem(item);
    setShowValidation(false);
    navigate('/cart');
  };

  const handleWishlist = () => {
    toggleWishlist({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: selection.selectedColorImage || product.thumb,
      unitPrice: selection.price?.payable ?? product.price,
    });
  };

  return (
    <div>
      <Breadcrumbs items={crumbs} />

      <section className="grid gap-8 md:grid-cols-2 md:gap-8 lg:gap-12">
        <ProductGallery
          images={gallery}
          alt={product.name}
          wishlistActive={wishlistActive}
          onToggleWishlist={handleWishlist}
        />

        <div className="flex flex-col gap-5">
          <ProductInfo
            brand={brand}
            title={product.name}
            categories={product.categories}
            inStock={inStock}
          />
          <ProductPrice price={selection.price} rating={rating} />
          <ProductDescription html={product.description} />
          <VariationSelector
            product={product}
            selected={selection.selected}
            onSelect={selection.setOption}
            isOptionAvailable={selection.checkOption}
          />
          <QuantitySelector
            value={selection.quantity}
            onChange={selection.setQuantity}
            hidden={product.is_quantity_hidden}
          />
          <ProductActions
            canAddToCart={selection.canAddToCart}
            onAddToCart={handleAdd}
            onCheckout={handleCheckout}
            validationMessage={
              showValidation && !selection.isComplete
                ? t('product.selectOptions')
                : null
            }
          />
        </div>
      </section>
    </div>
  );
}
