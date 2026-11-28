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

  it('supports keyboard spinbutton keys', async () => {
    const onChange = jest.fn();
    render(<QuantitySelector value={2} min={1} max={5} onChange={onChange} />);

    const spin = screen.getByRole('spinbutton');
    spin.focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(onChange).toHaveBeenCalledWith(3);

    await userEvent.keyboard('{Home}');
    expect(onChange).toHaveBeenCalledWith(1);

    await userEvent.keyboard('{End}');
    expect(onChange).toHaveBeenCalledWith(5);
  });

  it('hides when requested', () => {
    const { container } = render(
      <QuantitySelector value={1} onChange={jest.fn()} hidden />
    );
    expect(container).toBeEmptyDOMElement();
  });
});
