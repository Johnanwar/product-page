import { screen, waitFor } from '@testing-library/react';
import { PopularProducts } from 'components/related/PopularProducts';
import * as productApi from 'features/product/api/product.api';
import { RELATED_PRODUCTS } from 'features/product/data/relatedProducts';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('PopularProducts', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders popular product cards from api', async () => {
    jest
      .spyOn(productApi, 'getPopularProducts')
      .mockResolvedValue(RELATED_PRODUCTS.slice(0, 2));

    renderWithProviders(<PopularProducts />, {
      initialEntries: ['/products/Sneakers12'],
      routePath: '/products/:productSlug',
    });

    await waitFor(() => {
      expect(screen.getByText(RELATED_PRODUCTS[0].brand)).toBeInTheDocument();
    });
    expect(screen.getByText(/popular this week/i)).toBeInTheDocument();
  });
});
