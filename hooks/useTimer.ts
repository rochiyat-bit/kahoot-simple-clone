// Timer Hook for Questions

'use client';

import { useState, useEffect, useCallback } from 'react';

interface UseTimerOptions {
  duration: number; // Duration in seconds
  autoStart?: boolean;
  onComplete?: () => void;
  onTick?: (remainingTime: number) => void;
}

export function useTimer({
  duration,
  autoStart = false,
  onComplete,
  onTick,
}: UseTimerOptions) {
  const [remainingTime, setRemainingTime] = useState(duration);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [startTime, setStartTime] = useState<number | null>(null);

  const start = useCallback(() => {
    setIsRunning(true);
    setStartTime(Date.now());
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setRemainingTime(duration);
    setIsRunning(false);
    setStartTime(null);
  }, [duration]);

  const restart = useCallback(() => {
    setRemainingTime(duration);
    setIsRunning(true);
    setStartTime(Date.now());
  }, [duration]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setRemainingTime((prev) => {
        const newTime = prev - 0.1;

        if (newTime <= 0) {
          setIsRunning(false);
          onComplete?.();
          return 0;
        }

        onTick?.(Math.ceil(newTime));
        return newTime;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning, onComplete, onTick]);

  // Calculate elapsed time in milliseconds
  const elapsedTime = startTime ? Date.now() - startTime : 0;

  // Calculate progress percentage (0-100)
  const progress = ((duration - remainingTime) / duration) * 100;

  return {
    remainingTime: Math.ceil(remainingTime),
    isRunning,
    progress,
    elapsedTime,
    start,
    pause,
    reset,
    restart,
  };
}
