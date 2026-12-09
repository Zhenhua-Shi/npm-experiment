// a custom hook that tracks a previous value using useEffect() 
// which is always one step behind the main render cycle

import { useEffect, useRef } from "react";

export function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}
