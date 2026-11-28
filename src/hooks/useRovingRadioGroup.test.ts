import { renderHook, act } from '@testing-library/react';
import { useRovingRadioGroup } from 'hooks/useRovingRadioGroup';

function keyEvent(key: string) {
  return {
    key,
    preventDefault: jest.fn(),
  } as unknown as React.KeyboardEvent<HTMLButtonElement>;
}

describe('useRovingRadioGroup', () => {
  it('selects next and previous options with arrows', () => {
    const onSelect = jest.fn();
    const { result } = renderHook(() =>
      useRovingRadioGroup({
        values: ['a', 'b', 'c'],
        selectedValue: 'a',
        isEnabled: () => true,
        onSelect,
      })
    );

    act(() => {
      result.current.onOptionKeyDown(keyEvent('ArrowRight'), 0);
    });
    expect(onSelect).toHaveBeenCalledWith('b');

    act(() => {
      result.current.onOptionKeyDown(keyEvent('End'), 0);
    });
    expect(onSelect).toHaveBeenCalledWith('c');

    act(() => {
      result.current.onOptionKeyDown(keyEvent('Home'), 2);
    });
    expect(onSelect).toHaveBeenCalledWith('a');
  });

  it('skips disabled options', () => {
    const onSelect = jest.fn();
    const { result } = renderHook(() =>
      useRovingRadioGroup({
        values: ['a', 'b', 'c'],
        selectedValue: 'a',
        isEnabled: (value) => value !== 'b',
        onSelect,
      })
    );

    act(() => {
      result.current.onOptionKeyDown(keyEvent('ArrowRight'), 0);
    });
    expect(onSelect).toHaveBeenCalledWith('c');
  });

  it('handles arrow left, space and enter', () => {
    const onSelect = jest.fn();
    const { result } = renderHook(() =>
      useRovingRadioGroup({
        values: ['a', 'b', 'c'],
        selectedValue: 'b',
        isEnabled: () => true,
        onSelect,
      })
    );

    act(() => {
      result.current.onOptionKeyDown(keyEvent('ArrowLeft'), 1);
    });
    expect(onSelect).toHaveBeenCalledWith('a');

    act(() => {
      result.current.onOptionKeyDown(keyEvent(' '), 1);
    });
    expect(onSelect).toHaveBeenCalledWith('b');

    act(() => {
      result.current.onOptionKeyDown(keyEvent('Enter'), 2);
    });
    expect(onSelect).toHaveBeenCalledWith('c');

    act(() => {
      result.current.onOptionKeyDown(keyEvent('Escape'), 0);
    });
  });

  it('falls back when selection is missing or disabled', () => {
    const onSelect = jest.fn();
    const { result, rerender } = renderHook(
      ({ selectedValue }: { selectedValue?: string }) =>
        useRovingRadioGroup({
          values: ['a', 'b'],
          selectedValue,
          isEnabled: (value) => value === 'b',
          onSelect,
        }),
      { initialProps: { selectedValue: undefined as string | undefined } }
    );

    expect(result.current.getTabIndex(1)).toBe(0);

    rerender({ selectedValue: 'a' });
    expect(result.current.getTabIndex(1)).toBe(0);

    act(() => {
      result.current.onOptionKeyDown(keyEvent('Home'), 1);
      result.current.onOptionKeyDown(keyEvent('End'), 1);
      result.current.onOptionKeyDown(keyEvent('ArrowUp'), 1);
    });
    expect(onSelect).toHaveBeenCalledWith('b');
  });
});
