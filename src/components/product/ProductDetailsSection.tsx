import { useState } from 'react';
import { Breadcrumbs } from 'components/layout/Breadcrumbs';
import { ProductActions } from 'components/product/ProductActions';
import { ProductDescription } from 'components/product/ProductDescription';
import { ProductGallery } from 'components/product/ProductGallery';
import { ProductInfo } from 'components/product/ProductInfo';
import { ProductPrice } from 'components/product/ProductPrice';
import { QuantitySelector } from 'components/product/QuantitySelector';
import { VariationSelector } from 'components/product/VariationSelector';
import { useCartStore } from 'features/cart/store/cartStore';
import {
  MAIN_PRODUCT_GALLERY,
  MAIN_PRODUCT_META,
  mainProduct,
} from 'features/product/data/mainProduct';
import { useVariantSelection } from 'features/product/hooks/useVariantSelection';
import { useTranslation } from 'features/i18n/hooks/useTranslation';

const INITIAL_SELECTION = {
  color: 'Royal Brown',
  size: '8',
};

export function ProductDetailsSection() {
  const { t } = useTranslation();
  const product = mainProduct;
  const selection = useVariantSelection(product, INITIAL_SELECTION);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const [showValidation, setShowValidation] = useState(false);

  const crumbs = [
    { label: t('breadcrumb.home'), to: '/' },
    ...product.categories.map((category) => ({
      label: category.name,
      to: `/collections/${category.slug}`,
    })),
    { label: product.name },
  ];

  const handleAdd = () => {
    if (!selection.canAddToCart || !selection.selectedVariant || !selection.price) {
      setShowValidation(true);
      return;
    }

    addItem({
      productId: product.id,
      variantId: selection.selectedVariant.id,
      slug: product.slug,
      name: product.name,
      image: product.thumb,
      unitPrice: selection.price.payable,
      compareAtPrice: selection.price.onSale
        ? selection.price.regular
        : undefined,
      quantity: selection.quantity,
      maxQuantity: 99,
      selectedVariations: selection.selected,
    });

    setShowValidation(false);
    openCart();
  };

  return (
    <div>
      <Breadcrumbs items={crumbs} />

      <section className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductGallery images={MAIN_PRODUCT_GALLERY} alt={product.name} />

        <div className="flex flex-col gap-5">
          <ProductInfo brand={MAIN_PRODUCT_META.brand} title={product.name} />
          <ProductPrice
            price={selection.price!}
            soldCount={MAIN_PRODUCT_META.soldCount}
            rating={MAIN_PRODUCT_META.rating}
          />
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
            onCheckout={handleAdd}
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
