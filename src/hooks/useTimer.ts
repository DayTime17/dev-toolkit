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
    currentTag,
    setStatus,
    setTimeLeft,
    setIsRunning,
    incrementPomodoros,
    resetPomodoros,
    switchToNext,
    addRecord,
  } = store();

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prevStatusRef = useRef<TimerStatus>(status);
  const startTimeRef = useRef<string | null>(null);
  const sessionStartTimeRef = useRef<number>(0);

  useEffect(() => {
    if (isRunning && status === 'focus' && !startTimeRef.current) {
      const now = new Date();
      startTimeRef.current = now.toTimeString().slice(0, 5);
      sessionStartTimeRef.current = now.getTime();
    }
  }, [isRunning, status]);

  useEffect(() => {
    if (prevStatusRef.current !== status) {
      prevStatusRef.current = status;
      if (settings.soundEnabled) {
        playNotificationSound();
      }
    }
  }, [status, settings.soundEnabled]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const currentTime = store.getState().timeLeft;
        if (currentTime <= 1) {
          clearInterval(intervalRef.current!);
          setIsRunning(false);

          if (status === 'focus') {
            incrementPomodoros();
            
            if (startTimeRef.current) {
              const endTime = new Date();
              const durationMinutes = Math.round((endTime.getTime() - sessionStartTimeRef.current) / 60000);
              
              addRecord({
                date: new Date().toISOString().split('T')[0],
                startTime: startTimeRef.current,
                endTime: endTime.toTimeString().slice(0, 5),
                duration: durationMinutes > 0 ? durationMinutes : settings.focusDuration,
                tag: currentTag,
              });
            }
            startTimeRef.current = null;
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
    startTimeRef.current = null;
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
    const currentStatus = store.getState().status;
    if (currentStatus === 'focus') {
      incrementPomodoros();
      
      if (startTimeRef.current) {
        const endTime = new Date();
        const durationMinutes = Math.round((endTime.getTime() - sessionStartTimeRef.current) / 60000);
        
        addRecord({
          date: new Date().toISOString().split('T')[0],
          startTime: startTimeRef.current,
          endTime: endTime.toTimeString().slice(0, 5),
          duration: durationMinutes > 0 ? durationMinutes : settings.focusDuration,
          tag: currentTag,
        });
      }
      startTimeRef.current = null;
    }
    switchToNext();
  };

  return {
    status,
    timeLeft,
    isRunning,
    completedPomodoros,
    settings,
    currentTag,
    toggleTimer,
    reset,
    resetPomodoroCount,
    skipToNext,
  };
}
