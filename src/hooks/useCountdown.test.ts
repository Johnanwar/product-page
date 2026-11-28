import { act, renderHook } from '@testing-library/react';
import { formatCountdown, useCountdown } from 'hooks/useCountdown';

describe('formatCountdown', () => {
  it('formats minutes and seconds with padding', () => {
    expect(formatCountdown(125)).toBe('02:05');
    expect(formatCountdown(0)).toBe('00:00');
    expect(formatCountdown(9)).toBe('00:09');
  });

  it('clamps negative values to zero', () => {
    expect(formatCountdown(-10)).toBe('00:00');
  });
});

describe('useCountdown', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('counts down every second', () => {
    const { result } = renderHook(() => useCountdown(3));

    expect(result.current).toBe('00:03');

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(result.current).toBe('00:02');

    act(() => {
      jest.advanceTimersByTime(2000);
    });
    expect(result.current).toBe('00:00');

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(result.current).toBe('00:00');
  });
});
