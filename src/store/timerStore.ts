import { create } from 'zustand';

export type TimerStatus = 'focus' | 'shortBreak' | 'longBreak';

export interface TimerSettings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  soundEnabled: boolean;
  autoNext: boolean;
}

interface TimerState {
  status: TimerStatus;
  timeLeft: number;
  isRunning: boolean;
  completedPomodoros: number;
  settings: TimerSettings;
  showSettings: boolean;
  setStatus: (status: TimerStatus) => void;
  setTimeLeft: (time: number) => void;
  setIsRunning: (running: boolean) => void;
  incrementPomodoros: () => void;
  resetPomodoros: () => void;
  updateSettings: (settings: Partial<TimerSettings>) => void;
  toggleSettings: (show?: boolean) => void;
  resetTimer: () => void;
  switchToNext: () => void;
}

const DEFAULT_SETTINGS: TimerSettings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  soundEnabled: true,
  autoNext: false,
};

export const useTimerStore = create<TimerState>((set, get) => ({
  status: 'focus',
  timeLeft: DEFAULT_SETTINGS.focusDuration * 60,
  isRunning: false,
  completedPomodoros: 0,
  settings: DEFAULT_SETTINGS,
  showSettings: false,

  setStatus: (status) => set({ status }),
  setTimeLeft: (time) => set({ timeLeft: time }),
  setIsRunning: (running) => set({ isRunning: running }),

  incrementPomodoros: () =>
    set((state) => ({ completedPomodoros: state.completedPomodoros + 1 })),

  resetPomodoros: () => set({ completedPomodoros: 0 }),

  updateSettings: (newSettings) =>
    set((state) => {
      const updated = { ...state.settings, ...newSettings };
      let newTimeLeft = state.timeLeft;
      // If we're not running and the current status duration changed, update timeLeft
      if (!state.isRunning) {
        const durationMap = {
          focus: updated.focusDuration,
          shortBreak: updated.shortBreakDuration,
          longBreak: updated.longBreakDuration,
        };
        newTimeLeft = durationMap[state.status] * 60;
      }
      return { settings: updated, timeLeft: newTimeLeft };
    }),

  toggleSettings: (show) =>
    set((state) => ({
      showSettings: show !== undefined ? show : !state.showSettings,
    })),

  resetTimer: () => {
    const { status, settings } = get();
    const durationMap = {
      focus: settings.focusDuration,
      shortBreak: settings.shortBreakDuration,
      longBreak: settings.longBreakDuration,
    };
    set({
      timeLeft: durationMap[status] * 60,
      isRunning: false,
    });
  },

  switchToNext: () => {
    const { status, completedPomodoros, settings } = get();
    let nextStatus: TimerStatus;
    // Determine what pomodoro count to use for long break check
    // If current status is focus, we're about to complete one, so add 1
    const effectivePomodoros = status === 'focus'
      ? completedPomodoros + 1
      : completedPomodoros;
    if (status === 'focus') {
      // After focus, switch to break
      nextStatus =
        effectivePomodoros > 0 && effectivePomodoros % 4 === 0
          ? 'longBreak'
          : 'shortBreak';
    } else {
      // After break, switch back to focus
      nextStatus = 'focus';
    }
    const durationMap = {
      focus: settings.focusDuration,
      shortBreak: settings.shortBreakDuration,
      longBreak: settings.longBreakDuration,
    };
    set({
      status: nextStatus,
      timeLeft: durationMap[nextStatus] * 60,
      isRunning: false,
    });
  },
}));
