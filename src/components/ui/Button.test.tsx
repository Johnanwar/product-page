import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from 'components/ui/Button';

describe('Button', () => {
  it('renders variants and handles click', async () => {
    const onClick = jest.fn();
    const { rerender } = render(
      <Button variant="primary" onClick={onClick}>
        Save
      </Button>
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).toHaveBeenCalled();

    rerender(
      <Button variant="secondary" disabled>
        Busy
      </Button>
    );
    expect(screen.getByRole('button', { name: 'Busy' })).toBeDisabled();

    rerender(
      <Button variant="ghost" type="submit">
        Ghost
      </Button>
    );
    expect(screen.getByRole('button', { name: 'Ghost' })).toHaveAttribute(
      'type',
      'submit'
    );

    rerender(<Button>Default</Button>);
    expect(screen.getByRole('button', { name: 'Default' })).toHaveAttribute(
      'type',
      'button'
    );
  });
});
