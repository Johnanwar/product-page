import { useUiStore } from 'features/ui/store/uiStore';

describe('uiStore', () => {
  beforeEach(() => {
    useUiStore.setState({ isMobileMenuOpen: false, toast: null });
  });

  it('opens, closes and toggles mobile menu', () => {
    useUiStore.getState().openMobileMenu();
    expect(useUiStore.getState().isMobileMenuOpen).toBe(true);

    useUiStore.getState().closeMobileMenu();
    expect(useUiStore.getState().isMobileMenuOpen).toBe(false);

    useUiStore.getState().toggleMobileMenu();
    expect(useUiStore.getState().isMobileMenuOpen).toBe(true);
  });

  it('shows and hides toast', () => {
    useUiStore.getState().showToast({
      message: 'Added',
      actionLabel: 'View cart',
      actionTo: '/cart',
    });

    expect(useUiStore.getState().toast).toEqual(
      expect.objectContaining({
        message: 'Added',
        actionLabel: 'View cart',
        actionTo: '/cart',
      })
    );

    useUiStore.getState().hideToast();
    expect(useUiStore.getState().toast).toBeNull();
  });
});
