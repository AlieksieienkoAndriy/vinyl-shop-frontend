import { useEffect, useRef } from "react";
import { isEditableTarget } from "@/shared/lib";

export function useHotkey(
  key: string,
  handler: (event: KeyboardEvent) => void,
): void {
  const handlerRef = useRef(handler);

  // Keeps the latest handler. It runs after every render, so the listener
  // below never calls an outdated version (a stale closure)
  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      if (event.key !== key) return;

      handlerRef.current(event);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [key]);
}
