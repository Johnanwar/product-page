import { sanitizeHtml } from 'lib/sanitizeHtml';

describe('sanitizeHtml', () => {
  it('keeps safe html', () => {
    expect(sanitizeHtml('<p>Hello <strong>world</strong></p>')).toContain(
      'Hello'
    );
    expect(sanitizeHtml('<p>Hello <strong>world</strong></p>')).toContain(
      '<strong>'
    );
  });

  it('strips script tags', () => {
    const result = sanitizeHtml('<p>Hi</p><script>alert(1)</script>');
    expect(result).not.toContain('<script');
    expect(result).toContain('Hi');
  });
});
