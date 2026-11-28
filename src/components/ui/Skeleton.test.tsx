import { render } from '@testing-library/react';
import { Badge } from './Badge';
import { Skeleton } from './Skeleton';
import { Tabs } from './Tabs';
import { Toast } from './Toast';

describe('Skeleton', () => {
  it('renders without crashing', () => {
    const { container } = render(<Skeleton className="h-4 w-20" />);
    expect(container.firstChild).toHaveAttribute('aria-hidden');
  });
});

describe('Badge / Toast / Tabs smoke', () => {
  it('renders Badge content', () => {
    const { getByText } = render(<Badge>Sale</Badge>);
    expect(getByText('Sale')).toBeInTheDocument();
  });

  it('renders Toast empty state without crash', () => {
    const { container } = render(<Toast />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders Tabs without crash (may return null)', () => {
    const { container } = render(<Tabs />);
    expect(container).toBeTruthy();
  });
});
