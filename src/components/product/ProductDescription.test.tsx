import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductDescription } from 'components/product/ProductDescription';

describe('ProductDescription', () => {
  it('truncates and expands/collapses', async () => {
    const longHtml = `<p>${'word '.repeat(80)}</p>`;
    render(<ProductDescription html={longHtml} collapsedLength={40} />);

    expect(screen.getByRole('button', { name: /see more/i })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /see more/i }));
    expect(screen.getByRole('button', { name: /see less/i })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /see less/i }));
    expect(screen.getByRole('button', { name: /see more/i })).toBeInTheDocument();
  });

  it('shows full short description without toggle', () => {
    render(<ProductDescription html="<p>Short</p>" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText('Short')).toBeInTheDocument();
  });
});
