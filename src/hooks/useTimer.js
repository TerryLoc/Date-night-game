import { useState, useEffect, useRef, useCallback } from "react";

export function useTimer(initialSecs) {
  const [secs, setSecs] = useState(initialSecs);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecs((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const start = useCallback(() => {
    setSecs((s) => (s === 0 ? initialSecs : s));
    setRunning(true);
  }, [initialSecs]);

  const reset = useCallback(
    (newSecs) => {
      clearInterval(intervalRef.current);
      setRunning(false);
      setSecs(newSecs ?? initialSecs);
    },
    [initialSecs],
  );

  const urgent = running && secs <= 15;

  return { secs, running, urgent, start, reset };
}
