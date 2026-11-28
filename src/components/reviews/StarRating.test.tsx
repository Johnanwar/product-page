import { render } from '@testing-library/react';
import { StarRating } from './StarRating';
import { ReviewPagination } from './ReviewPagination';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from 'test-utils/renderWithProviders';

describe('StarRating', () => {
  it('renders max stars', () => {
    const { container } = render(<StarRating value={3.5} max={5} />);
    expect(container.querySelectorAll('svg')).toHaveLength(5);
  });
});

describe('ReviewPagination', () => {
  it('renders pages and calls onChange', async () => {
    const onChange = jest.fn();
    renderWithProviders(
      <ReviewPagination page={1} totalPages={3} onChange={onChange} />
    );

    expect(
      screen.getByRole('navigation', { name: /reviews pagination/i })
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '2' }));
    expect(onChange).toHaveBeenCalledWith(2);

    await userEvent.click(
      screen.getByRole('button', { name: /next page/i })
    );
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it('returns null when only one page', () => {
    renderWithProviders(
      <ReviewPagination page={1} totalPages={1} onChange={jest.fn()} />
    );
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });
});
