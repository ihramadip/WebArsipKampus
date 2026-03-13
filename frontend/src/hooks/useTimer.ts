import { useState, useEffect, useCallback } from 'react';

export const useTimer = (initialSeconds: number = 5048) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let interval: number | undefined;
    if (isRunning) {
      interval = window.setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const toggleTimer = useCallback(() => setIsRunning((prev) => !prev), []);
  const stopTimer = useCallback(() => {
    setIsRunning(false);
    setSeconds(0);
  }, []);

  const formatTime = (s: number) => {
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const sc = String(s % 60).padStart(2, '0');
    return `${h} : ${m} : ${sc}`;
  };

  return { time: formatTime(seconds), isRunning, toggleTimer, stopTimer };
};
