import { useUiStore } from 'features/ui/store/uiStore';

describe('uiStore', () => {
  beforeEach(() => {
    useUiStore.setState({ isMobileMenuOpen: false });
  });

  it('opens, closes and toggles mobile menu', () => {
    useUiStore.getState().openMobileMenu();
    expect(useUiStore.getState().isMobileMenuOpen).toBe(true);

    useUiStore.getState().closeMobileMenu();
    expect(useUiStore.getState().isMobileMenuOpen).toBe(false);

    useUiStore.getState().toggleMobileMenu();
    expect(useUiStore.getState().isMobileMenuOpen).toBe(true);
  });
});
