import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from 'components/layout/Header';
import { useUiStore } from 'features/ui/store/uiStore';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('Header', () => {
  beforeEach(() => {
    useUiStore.setState({ isMobileMenuOpen: false });
  });

  it('opens and closes mobile menu with escape', async () => {
    renderWithProviders(<Header />);

    await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(useUiStore.getState().isMobileMenuOpen).toBe(true);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(useUiStore.getState().isMobileMenuOpen).toBe(false);
  });

  it('closes mobile menu via close button', async () => {
    useUiStore.setState({ isMobileMenuOpen: true });
    renderWithProviders(<Header />);

    const closeButtons = screen.getAllByRole('button', { name: 'Close menu' });
    await userEvent.click(closeButtons[closeButtons.length - 1]);
    expect(useUiStore.getState().isMobileMenuOpen).toBe(false);
  });
});
