import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductGallery } from 'components/product/ProductGallery';

const images = [
  { id: '1', thumb: '/t1.jpg', src: '/s1.jpg' },
  { id: '2', thumb: '/t2.jpg', src: '/s2.jpg' },
];

describe('ProductGallery', () => {
  it('renders empty placeholder without images', () => {
    const { container } = render(<ProductGallery images={[]} alt="Product" />);
    expect(container.firstChild).toHaveAttribute('aria-hidden');
  });

  it('switches main image from thumbnail', async () => {
    render(<ProductGallery images={images} alt="Boot" />);

    expect(screen.getByRole('img', { name: 'Boot' })).toHaveAttribute(
      'src',
      '/s1.jpg'
    );

    await userEvent.click(screen.getByRole('tab', { name: /view image 2/i }));
    expect(screen.getByRole('img', { name: 'Boot' })).toHaveAttribute(
      'src',
      '/s2.jpg'
    );
  });

  it('navigates with arrow buttons', async () => {
    render(<ProductGallery images={images} alt="Boot" />);

    await userEvent.click(screen.getByRole('button', { name: /next image/i }));
    expect(screen.getByRole('img', { name: 'Boot' })).toHaveAttribute(
      'src',
      '/s2.jpg'
    );

    await userEvent.click(screen.getByRole('button', { name: /previous image/i }));
    expect(screen.getByRole('img', { name: 'Boot' })).toHaveAttribute(
      'src',
      '/s1.jpg'
    );
  });

  it('supports keyboard navigation and share fallback', async () => {
    const writeText = jest.fn();
    Object.assign(navigator, {
      clipboard: { writeText },
      share: undefined,
    });

    render(<ProductGallery images={images} alt="Boot" />);
    const region = screen.getByRole('region', { name: 'Boot' });
    region.focus();

    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('img', { name: 'Boot' })).toHaveAttribute(
      'src',
      '/s2.jpg'
    );
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('img', { name: 'Boot' })).toHaveAttribute(
      'src',
      '/s1.jpg'
    );

    await userEvent.click(screen.getByRole('button', { name: /^share$/i }));
    expect(writeText).toHaveBeenCalled();
  });

  it('uses native share when available and toggles wishlist', async () => {
    const share = jest.fn().mockResolvedValue(undefined);
    const onToggleWishlist = jest.fn();
    Object.assign(navigator, { share });

    render(
      <ProductGallery
        images={images}
        alt="Boot"
        wishlistActive
        onToggleWishlist={onToggleWishlist}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: /^share$/i }));
    expect(share).toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: /wishlist/i }));
    expect(onToggleWishlist).toHaveBeenCalled();
  });
});
