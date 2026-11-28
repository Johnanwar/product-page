import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QuantitySelector } from 'components/product/QuantitySelector';

describe('QuantitySelector', () => {
  it('changes quantity', async () => {
    const onChange = jest.fn();
    render(<QuantitySelector value={2} onChange={onChange} />);

    await userEvent.click(screen.getByRole('button', { name: /increase/i }));
    expect(onChange).toHaveBeenCalledWith(3);

    await userEvent.click(screen.getByRole('button', { name: /decrease/i }));
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('hides when requested', () => {
    const { container } = render(
      <QuantitySelector value={1} onChange={jest.fn()} hidden />
    );
    expect(container).toBeEmptyDOMElement();
  });
});
