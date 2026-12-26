import { useEffect, useReducer, type Dispatch } from "react";
import { readStorage, writeStorage } from "@/shared/lib";

export function usePersistedReducer<S, A>(
  reducer: (state: S, action: A) => S,
  key: string,
  readState: (raw: string | null) => S,
): [S, Dispatch<A>] {
  // Lazy initializer: storage is read only on the first render
  const [state, dispatch] = useReducer(reducer, undefined, () =>
    readState(readStorage(key)),
  );

  useEffect(() => {
    writeStorage(key, JSON.stringify(state));
  }, [key, state]);

  return [state, dispatch];
}
