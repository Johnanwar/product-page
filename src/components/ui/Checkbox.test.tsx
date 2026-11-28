import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from 'components/ui/Checkbox';

describe('Checkbox', () => {
  it('toggles with label', async () => {
    const onChange = jest.fn();
    render(
      <Checkbox id="c1" label="Accept" checked={false} onChange={onChange} />
    );
    await userEvent.click(screen.getByLabelText('Accept'));
    expect(onChange).toHaveBeenCalled();
  });
});
