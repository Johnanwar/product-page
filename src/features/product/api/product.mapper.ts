import { EasyOrdersProductResponse } from 'features/product/api/product.types';
import { RelatedProductItem } from 'features/product/data/relatedProducts';
import { GalleryImage, Product } from 'features/product/types';

export function mapEasyOrdersProduct(
  payload: EasyOrdersProductResponse
): Product {
  return {
    id: payload.id,
    name: payload.name,
    slug: payload.slug,
    price: payload.price,
    sale_price: payload.sale_price,
    description: payload.description ?? '',
    thumb: payload.thumb,
    images: payload.images ?? [],
    quantity: payload.quantity,
    track_stock: payload.track_stock,
    disable_orders_for_no_stock: payload.disable_orders_for_no_stock,
    is_quantity_hidden: payload.is_quantity_hidden,
    custom_currency: payload.custom_currency || undefined,
    variations: (payload.variations ?? []).map((variation) => ({
      id: variation.id,
      name: variation.name,
      product_id: variation.product_id,
      type: variation.type,
      props: (variation.props ?? []).map((prop) => ({
        id: prop.id,
        name: prop.name,
        variation_id: prop.variation_id,
        value: prop.value,
      })),
    })),
    variants: (payload.variants ?? []).map((variant) => ({
      id: variant.id,
      product_id: variant.product_id,
      price: variant.price,
      sale_price: variant.sale_price,
      quantity: variant.quantity,
      taager_code: variant.taager_code,
      variation_props: (variant.variation_props ?? []).map((prop) => ({
        id: prop.id,
        variation: prop.variation,
        variation_prop: prop.variation_prop,
        product_variant_id: prop.product_variant_id,
      })),
    })),
    categories: (payload.categories ?? []).map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      thumb: category.thumb,
      show_in_header: category.show_in_header,
    })),
    reviews: payload.reviews ?? null,
  };
}

export function mapProductGallery(
  product: Product,
  selectedColorImage?: string | null
): GalleryImage[] {
  const urls = [product.thumb, ...(product.images ?? [])];

  if (selectedColorImage) {
    urls.unshift(selectedColorImage);
  }

  const unique = Array.from(new Set(urls.filter(Boolean)));

  return unique.map((src, index) => ({
    id: `gallery-${index}-${src}`,
    thumb: src,
    src,
  }));
}

export function getDefaultSelection(product: Product): Record<string, string> {
  const selected: Record<string, string> = {};

  product.variations.forEach((variation) => {
    const first = variation.props[0];
    if (first) selected[variation.name] = first.name;
  });

  return selected;
}

export function getProductBrand(product: Product, fallback: string): string {
  return product.categories?.[0]?.name || fallback;
}

export function getProductRating(product: Product): number | null {
  const reviews = product.reviews;
  if (!reviews?.length) return null;
  const sum = reviews.reduce((acc, item) => acc + (item.rating || 0), 0);
  return sum / reviews.length;
}

export function mapToRelatedProductItem(
  product: Product,
  brandFallback = ''
): RelatedProductItem {
  const payable =
    product.sale_price > 0 && product.sale_price < product.price
      ? product.sale_price
      : product.price;
  const rating = getProductRating(product);

  return {
    id: product.id,
    slug: product.slug,
    brand: getProductBrand(product, brandFallback),
    name: product.name,
    price: payable,
    rating: rating ?? 0,
    soldCount: 0,
    image: product.thumb,
  };
}

export function normalizeProductList(payload: unknown): EasyOrdersProductResponse[] {
  if (Array.isArray(payload)) {
    return payload as EasyOrdersProductResponse[];
  }

  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    if (Array.isArray(record.data)) {
      return record.data as EasyOrdersProductResponse[];
    }
    if (Array.isArray(record.products)) {
      return record.products as EasyOrdersProductResponse[];
    }
  }

  return [];
}
