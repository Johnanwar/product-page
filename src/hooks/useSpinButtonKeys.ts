import { KeyboardEvent, useCallback } from 'react';

interface UseSpinButtonKeysOptions {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

/** Arrow / Home / End keyboard handling for quantity spinbuttons. */
export function useSpinButtonKeys({
  value,
  min,
  max,
  onChange,
}: UseSpinButtonKeysOptions) {
  return useCallback(
    (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowUp':
        case 'ArrowRight':
          event.preventDefault();
          if (value < max) onChange(value + 1);
          break;
        case 'ArrowDown':
        case 'ArrowLeft':
          event.preventDefault();
          if (value > min) onChange(value - 1);
          break;
        case 'Home':
          event.preventDefault();
          onChange(min);
          break;
        case 'End':
          event.preventDefault();
          onChange(max);
          break;
        default:
          break;
      }
    },
    [max, min, onChange, value]
  );
}
