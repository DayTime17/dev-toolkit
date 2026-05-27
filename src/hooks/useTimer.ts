import { useEffect, useRef, useCallback } from 'react';
import { useTimerStore, TimerStatus } from '../store/timerStore';
import { playNotificationSound } from '../utils/audio';

export function useTimer() {
  const store = useTimerStore;
  const {
    status,
    timeLeft,
    isRunning,
    completedPomodoros,
    settings,
    setStatus,
    setTimeLeft,
    setIsRunning,
    incrementPomodoros,
    resetPomodoros,
    switchToNext,
  } = store();

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prevStatusRef = useRef<TimerStatus>(status);

  // Detect status change (phase transition)
  useEffect(() => {
    if (prevStatusRef.current !== status) {
      prevStatusRef.current = status;
      if (settings.soundEnabled) {
        playNotificationSound();
      }
    }
  }, [status, settings.soundEnabled]);

  // Timer countdown logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const currentTime = store.getState().timeLeft;
        if (currentTime <= 1) {
          // Time's up
          clearInterval(intervalRef.current!);
          setIsRunning(false);

          if (status === 'focus') {
            incrementPomodoros();
          }

          if (settings.autoNext) {
            setTimeout(() => {
              switchToNext();
              setIsRunning(true);
            }, 500);
          }

          setTimeLeft(0);
        } else {
          setTimeLeft(currentTime - 1);
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, status, settings.autoNext]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const reset = () => {
    setIsRunning(false);
    const durationMap: Record<TimerStatus, number> = {
      focus: settings.focusDuration,
      shortBreak: settings.shortBreakDuration,
      longBreak: settings.longBreakDuration,
    };
    setTimeLeft(durationMap[status] * 60);
  };

  const resetPomodoroCount = () => {
    resetPomodoros();
  };

  const skipToNext = () => {
    setIsRunning(false);
    // If skipping from focus, count the pomodoro first
    const currentStatus = store.getState().status;
    if (currentStatus === 'focus') {
      incrementPomodoros();
    }
    switchToNext();
  };

  return {
    status,
    timeLeft,
    isRunning,
    completedPomodoros,
    settings,
    toggleTimer,
    reset,
    resetPomodoroCount,
    skipToNext,
  };
}
