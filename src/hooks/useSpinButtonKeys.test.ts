import { renderHook } from '@testing-library/react';
import { useSpinButtonKeys } from 'hooks/useSpinButtonKeys';

function keyEvent(key: string) {
  return {
    key,
    preventDefault: jest.fn(),
  } as unknown as React.KeyboardEvent;
}

describe('useSpinButtonKeys', () => {
  it('adjusts value with arrows and home/end', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useSpinButtonKeys({ value: 3, min: 1, max: 5, onChange })
    );

    result.current(keyEvent('ArrowUp'));
    expect(onChange).toHaveBeenCalledWith(4);

    result.current(keyEvent('ArrowDown'));
    expect(onChange).toHaveBeenCalledWith(2);

    result.current(keyEvent('Home'));
    expect(onChange).toHaveBeenCalledWith(1);

    result.current(keyEvent('End'));
    expect(onChange).toHaveBeenCalledWith(5);

    result.current(keyEvent('ArrowLeft'));
    expect(onChange).toHaveBeenCalledWith(2);

    result.current(keyEvent('Escape'));
    expect(onChange).toHaveBeenCalledTimes(5);
  });

  it('ignores arrows at bounds', () => {
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useSpinButtonKeys({ value: 5, min: 1, max: 5, onChange })
    );

    result.current(keyEvent('ArrowUp'));
    result.current(keyEvent('ArrowRight'));
    expect(onChange).not.toHaveBeenCalled();

    const atMin = renderHook(() =>
      useSpinButtonKeys({ value: 1, min: 1, max: 5, onChange })
    );
    atMin.result.current(keyEvent('ArrowDown'));
    atMin.result.current(keyEvent('ArrowLeft'));
    expect(onChange).not.toHaveBeenCalled();
  });
});
