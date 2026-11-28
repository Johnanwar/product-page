import { KeyboardEvent, useCallback, useRef } from 'react';

interface UseRovingRadioGroupOptions {
  values: string[];
  selectedValue?: string;
  isEnabled: (value: string) => boolean;
  onSelect: (value: string) => void;
}

/** Keyboard + roving tabindex helpers for a radiogroup of option buttons. */
export function useRovingRadioGroup({
  values,
  selectedValue,
  isEnabled,
  onSelect,
}: UseRovingRadioGroupOptions) {
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const enabledIndexes = values
    .map((value, index) => ({ value, index }))
    .filter(({ value }) => isEnabled(value));

  const selectedIndex = values.findIndex((value) => value === selectedValue);
  const focusIndex =
    selectedIndex >= 0 && isEnabled(values[selectedIndex])
      ? selectedIndex
      : (enabledIndexes[0]?.index ?? 0);

  const focusAt = useCallback((index: number) => {
    optionRefs.current[index]?.focus();
  }, []);

  const move = useCallback(
    (fromIndex: number, direction: 1 | -1) => {
      if (!enabledIndexes.length) return;
      const currentPos = Math.max(
        0,
        enabledIndexes.findIndex((item) => item.index === fromIndex)
      );
      const next =
        enabledIndexes[
          (currentPos + direction + enabledIndexes.length) % enabledIndexes.length
        ];
      onSelect(next.value);
      focusAt(next.index);
    },
    [enabledIndexes, focusAt, onSelect]
  );

  const onOptionKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          event.preventDefault();
          move(index, 1);
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          event.preventDefault();
          move(index, -1);
          break;
        case 'Home':
          event.preventDefault();
          if (enabledIndexes[0]) {
            onSelect(enabledIndexes[0].value);
            focusAt(enabledIndexes[0].index);
          }
          break;
        case 'End':
          event.preventDefault();
          {
            const last = enabledIndexes[enabledIndexes.length - 1];
            if (last) {
              onSelect(last.value);
              focusAt(last.index);
            }
          }
          break;
        case ' ':
        case 'Enter':
          event.preventDefault();
          if (isEnabled(values[index])) onSelect(values[index]);
          break;
        default:
          break;
      }
    },
    [enabledIndexes, focusAt, isEnabled, move, onSelect, values]
  );

  const setOptionRef = useCallback(
    (index: number) => (node: HTMLButtonElement | null) => {
      optionRefs.current[index] = node;
    },
    []
  );

  const getTabIndex = useCallback(
    (index: number) => (index === focusIndex ? 0 : -1),
    [focusIndex]
  );

  return { setOptionRef, getTabIndex, onOptionKeyDown };
}
