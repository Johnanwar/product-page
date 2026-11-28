import { buildGalleryImages } from 'features/product/utils/gallery';
import { makeProduct } from 'test-utils/fixtures';

describe('buildGalleryImages', () => {
  it('builds unique gallery from thumb and images', () => {
    const product = makeProduct({
      thumb: 'thumb.jpg',
      images: ['a.jpg', 'thumb.jpg', 'b.jpg'],
    });
    const gallery = buildGalleryImages(product);
    expect(gallery.map((item) => item.src)).toEqual([
      'thumb.jpg',
      'a.jpg',
      'b.jpg',
    ]);
  });

  it('puts selected color image first', () => {
    const product = makeProduct({
      thumb: 'thumb.jpg',
      images: ['a.jpg'],
    });
    const gallery = buildGalleryImages(product, 'color.jpg');
    expect(gallery[0].src).toBe('color.jpg');
  });
});
