import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReviewTabs } from 'components/reviews/ReviewTabs';

describe('ReviewTabs', () => {
  it('changes active tab', async () => {
    const onChange = jest.fn();
    render(<ReviewTabs value="all" onChange={onChange} />);

    await userEvent.click(screen.getByRole('tab', { name: /with photo/i }));
    expect(onChange).toHaveBeenCalledWith('media');
  });
});
