import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReviewPagination } from 'components/reviews/ReviewPagination';

describe('ReviewPagination', () => {
  it('returns null for single page', () => {
    const { container } = render(
      <ReviewPagination page={1} totalPages={1} onChange={jest.fn()} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('changes page and shows ellipsis for large totals', async () => {
     const onChange = jest.fn();
    const { rerender } = render(
      <ReviewPagination page={1} totalPages={8} onChange={onChange} />
    );

    expect(screen.getAllByText('...').length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('button', { name: '2' }));
    expect(onChange).toHaveBeenCalledWith(2);

    await userEvent.click(screen.getByRole('button', { name: /next page/i }));
    expect(onChange).toHaveBeenCalledWith(2);

    rerender(<ReviewPagination page={7} totalPages={8} onChange={onChange} />);
    expect(screen.getByRole('button', { name: '7' })).toHaveAttribute(
      'aria-current',
      'page'
    );

    rerender(<ReviewPagination page={4} totalPages={8} onChange={onChange} />);
    expect(screen.getByRole('button', { name: '4' })).toBeInTheDocument();
  });
});
