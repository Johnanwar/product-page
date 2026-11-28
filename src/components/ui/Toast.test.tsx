import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toast } from 'components/ui/Toast';
import { useUiStore } from 'features/ui/store/uiStore';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('Toast', () => {
  beforeEach(() => {
    useUiStore.setState({ toast: null });
  });

  it('renders toast with cart link and dismisses', async () => {
    useUiStore.setState({
      toast: {
        id: '1',
        message: 'Added to cart',
        actionLabel: 'View cart',
        actionTo: '/cart',
      },
    });

    renderWithProviders(<Toast />);

    expect(screen.getByText('Added to cart')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view cart/i })).toHaveAttribute(
      'href',
      '/cart'
    );

    await userEvent.click(screen.getByRole('button', { name: /close/i }));
    expect(useUiStore.getState().toast).toBeNull();
  });

  it('auto hides after timeout', () => {
    jest.useFakeTimers();
    useUiStore.setState({
      toast: {
        id: '2',
        message: 'Added to cart',
      },
    });

    renderWithProviders(<Toast />);
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(useUiStore.getState().toast).toBeNull();
    jest.useRealTimers();
  });
});
