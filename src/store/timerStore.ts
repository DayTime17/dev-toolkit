import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TimerStatus = 'focus' | 'shortBreak' | 'longBreak';

export interface TimerColors {
  focusPrimary: string;
  focusSecondary: string;
  shortBreakPrimary: string;
  shortBreakSecondary: string;
  longBreakPrimary: string;
  longBreakSecondary: string;
}

export interface PomodoroRecord {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  tag: string;
  createdAt: number;
}

export interface TimerSettings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  soundEnabled: boolean;
  autoNext: boolean;
  customColors: TimerColors;
  useCustomColors: boolean;
  useCustomWallpaper: boolean;
  customWallpaper: string;
  selectedWallpaper: string;
  glowIntensity: number;
}

export interface ComponentPosition {
  x: number;
  y: number;
  width?: number;
  height?: number;
}

export const DEFAULT_COMPONENT_POSITIONS: Record<string, ComponentPosition> = {
  statusBadge: { x: 50, y: 10 },
  timerCircle: { x: 50, y: 40 },
  timerControls: { x: 50, y: 70 },
  pomodoroCounter: { x: 50, y: 82 },
  recordsButton: { x: 8, y: 8 },
  settingsButton: { x: 92, y: 8 },
  settingsModal: { x: 50, y: 50, width: 520 },
  recordsModal: { x: 50, y: 50, width: 620 },
  wallpaperModal: { x: 50, y: 50, width: 500 },
  tagSelector: { x: 50, y: 96 },
};

const MODAL_COMPONENTS = ['settingsModal', 'recordsModal', 'wallpaperModal'];

interface TimerState {
  status: TimerStatus;
  timeLeft: number;
  isRunning: boolean;
  completedPomodoros: number;
  settings: TimerSettings;
  showSettings: boolean;
  showRecords: boolean;
  showWallpaperSettings: boolean;
  records: PomodoroRecord[];
  searchQuery: string;
  selectedDate: string | null;
  tags: string[];
  currentTag: string;
  componentPositions: Record<string, ComponentPosition>;
  activeModal: string | null;
  setStatus: (status: TimerStatus) => void;
  setTimeLeft: (time: number) => void;
  setIsRunning: (running: boolean) => void;
  incrementPomodoros: () => void;
  decrementPomodoros: () => void;
  resetPomodoros: () => void;
  updateSettings: (settings: Partial<TimerSettings>) => void;
  toggleSettings: (show?: boolean) => void;
  toggleRecords: (show?: boolean) => void;
  toggleWallpaperSettings: (show?: boolean) => void;
  resetTimer: () => void;
  switchToNext: () => void;
  addRecord: (record: Omit<PomodoroRecord, 'id' | 'createdAt'>) => void;
  updateRecord: (id: string, updates: Partial<PomodoroRecord>) => void;
  deleteRecord: (id: string) => void;
  deleteSelectedRecords: (ids: string[]) => void;
  setSearchQuery: (query: string) => void;
  setSelectedDate: (date: string | null) => void;
  addTag: (tag: string) => void;
  removeTag: (tag: string) => void;
  setCurrentTag: (tag: string) => void;
  updateComponentPosition: (componentId: string, position: Partial<ComponentPosition>) => void;
  resetComponentPositions: () => void;
  setActiveModal: (modalId: string | null) => void;
}

const DEFAULT_COLORS: TimerColors = {
  focusPrimary: '#FF6B6B',
  focusSecondary: '#C0392B',
  shortBreakPrimary: '#27AE60',
  shortBreakSecondary: '#1E8449',
  longBreakPrimary: '#1ABC9C',
  longBreakSecondary: '#16A085',
};

const DEFAULT_SETTINGS: TimerSettings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  soundEnabled: true,
  autoNext: false,
  customColors: DEFAULT_COLORS,
  useCustomColors: false,
  useCustomWallpaper: false,
  customWallpaper: '',
  selectedWallpaper: '',
  glowIntensity: 0.35,
};

export const DEFAULT_WALLPAPERS = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1920&q=80',
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1920&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80',
  'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1920&q=80',
];

const fixComponentPositions = (positions: Record<string, ComponentPosition>): Record<string, ComponentPosition> => {
  const fixed: Record<string, ComponentPosition> = { ...positions };
  for (const key of Object.keys(fixed)) {
    const pos = fixed[key];
    if (MODAL_COMPONENTS.includes(key)) {
      if (pos.x < 0 || pos.x > window.innerWidth - (pos.width || 300)) {
        fixed[key] = { ...pos, x: DEFAULT_COMPONENT_POSITIONS[key].x };
      }
      if (pos.y < 0 || pos.y > window.innerHeight - 200) {
        fixed[key] = { ...pos, y: DEFAULT_COMPONENT_POSITIONS[key].y };
      }
    } else {
      if (pos.x > 100 || pos.x < 0) {
        fixed[key] = { ...pos, x: DEFAULT_COMPONENT_POSITIONS[key].x };
      }
      if (pos.y > 100 || pos.y < 0) {
        fixed[key] = { ...pos, y: DEFAULT_COMPONENT_POSITIONS[key].y };
      }
    }
  }
  return fixed;
};

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      status: 'focus',
      timeLeft: DEFAULT_SETTINGS.focusDuration * 60,
      isRunning: false,
      completedPomodoros: 0,
      settings: DEFAULT_SETTINGS,
      showSettings: false,
      showRecords: false,
      showWallpaperSettings: false,
      records: [],
      searchQuery: '',
      selectedDate: null,
      tags: ['工作', '学习', '阅读', '写作'],
      currentTag: '',
      componentPositions: DEFAULT_COMPONENT_POSITIONS,
      activeModal: null,

      setStatus: (status) => set({ status }),
      setTimeLeft: (time) => set({ timeLeft: time }),
      setIsRunning: (running) => set({ isRunning: running }),

      incrementPomodoros: () =>
        set((state) => ({ completedPomodoros: state.completedPomodoros + 1 })),

      decrementPomodoros: () =>
        set((state) => ({
          completedPomodoros: Math.max(0, state.completedPomodoros - 1),
        })),

      resetPomodoros: () => set({ completedPomodoros: 0 }),

      updateSettings: (newSettings) =>
        set((state) => {
          const updated = { ...state.settings, ...newSettings };
          let newTimeLeft = state.timeLeft;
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

      toggleRecords: (show) =>
        set((state) => ({
          showRecords: show !== undefined ? show : !state.showRecords,
        })),

      toggleWallpaperSettings: (show) =>
        set((state) => ({
          showWallpaperSettings: show !== undefined ? show : !state.showWallpaperSettings,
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
        const effectivePomodoros = status === 'focus'
          ? completedPomodoros + 1
          : completedPomodoros;
        if (status === 'focus') {
          nextStatus =
            effectivePomodoros > 0 && effectivePomodoros % 4 === 0
              ? 'longBreak'
              : 'shortBreak';
        } else {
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

      addRecord: (record) =>
        set((state) => ({
          records: [
            ...state.records,
            {
              ...record,
              id: Date.now().toString(),
              createdAt: Date.now(),
            },
          ],
        })),

      updateRecord: (id, updates) =>
        set((state) => ({
          records: state.records.map((r) =>
            r.id === id ? { ...r, ...updates } : r
          ),
        })),

      deleteRecord: (id) =>
        set((state) => ({
          records: state.records.filter((r) => r.id !== id),
        })),

      deleteSelectedRecords: (ids) =>
        set((state) => ({
          records: state.records.filter((r) => !ids.includes(r.id)),
        })),

      setSearchQuery: (query) => set({ searchQuery: query }),

      setSelectedDate: (date) => set({ selectedDate: date }),

      addTag: (tag) =>
        set((state) => ({
          tags: state.tags.includes(tag) ? state.tags : [...state.tags, tag],
        })),

      removeTag: (tag) =>
        set((state) => ({
          tags: state.tags.filter((t) => t !== tag),
          currentTag: state.currentTag === tag ? '' : state.currentTag,
        })),

      setCurrentTag: (tag) => set({ currentTag: tag }),

      updateComponentPosition: (componentId, position) =>
        set((state) => ({
          componentPositions: {
            ...state.componentPositions,
            [componentId]: {
              ...state.componentPositions[componentId],
              ...position,
            },
          },
        })),

      resetComponentPositions: () =>
        set({
          componentPositions: DEFAULT_COMPONENT_POSITIONS,
        }),

      setActiveModal: (modalId) => set({ activeModal: modalId }),
    }),
    {
      name: 'pomodoro-timer-storage-v2',
      merge: (persistedState: Partial<TimerState>, currentState: TimerState) => {
        if (persistedState.componentPositions) {
          const oldPositions = persistedState.componentPositions;
          if (
            oldPositions.statusBadge?.y !== DEFAULT_COMPONENT_POSITIONS.statusBadge.y ||
            oldPositions.timerCircle?.y !== DEFAULT_COMPONENT_POSITIONS.timerCircle.y ||
            oldPositions.timerControls?.y !== DEFAULT_COMPONENT_POSITIONS.timerControls.y
          ) {
            persistedState.componentPositions = DEFAULT_COMPONENT_POSITIONS;
          } else {
            persistedState.componentPositions = fixComponentPositions(persistedState.componentPositions);
          }
        }
        return { ...currentState, ...persistedState };
      },
    }
  )
);
