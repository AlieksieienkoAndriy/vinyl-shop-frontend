import { useCallback, useEffect, useRef } from "react";

export function useDebouncedCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delayMs: number,
): (...args: Args) => void {
  // The timer lives in a ref: changing it must not re-render anything
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  });

  // Cancels the pending call when the component unmounts
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  // Stable reference: it changes only when the delay changes
  return useCallback(
    (...args: Args) => {
      clearTimeout(timerRef.current);

      timerRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delayMs);
    },
    [delayMs],
  );
}
