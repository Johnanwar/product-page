import { screen, waitFor } from '@testing-library/react';
import { RelatedProducts } from 'components/related/RelatedProducts';
import * as productApi from 'features/product/api/product.api';
import { RELATED_PRODUCTS } from 'features/product/data/relatedProducts';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('RelatedProducts', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders related product cards from api', async () => {
    jest.spyOn(productApi, 'getProductBySlug').mockResolvedValue({
      id: 'p1',
      name: 'Main',
      slug: 'Sneakers12',
      price: 10,
      sale_price: 0,
      description: '',
      thumb: '',
      images: [],
      quantity: 1,
      track_stock: false,
      disable_orders_for_no_stock: false,
      is_quantity_hidden: false,
      variations: [],
      variants: [],
      categories: [],
      reviews: null,
    });
    jest
      .spyOn(productApi, 'getRelatedProducts')
      .mockResolvedValue(RELATED_PRODUCTS.slice(0, 2));

    renderWithProviders(<RelatedProducts />, {
      initialEntries: ['/products/Sneakers12'],
      routePath: '/products/:productSlug',
    });

    await waitFor(() => {
      expect(screen.getByText(RELATED_PRODUCTS[0].brand)).toBeInTheDocument();
    });
    expect(screen.getByText(/related product/i)).toBeInTheDocument();
  });
});
