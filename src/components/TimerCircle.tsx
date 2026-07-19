import { useTimerStore } from '../store/timerStore';

interface TimerCircleProps {
  progress: number;
  timeDisplay: string;
  status: string;
}

const DEFAULT_COLORS = {
  focus: {
    primary: '#FF7B7B',
    secondary: '#FFA0A0',
    glow: 'rgba(255, 123, 123, 0.35)',
    gradient: ['#FF7B7B', '#FFA0A0', '#FFB8B8'],
  },
  shortBreak: {
    primary: '#34D399',
    secondary: '#6EE7B7',
    glow: 'rgba(52, 211, 153, 0.35)',
    gradient: ['#34D399', '#6EE7B7', '#A7F3D0'],
  },
  longBreak: {
    primary: '#2DD4BF',
    secondary: '#5EEAD4',
    glow: 'rgba(45, 212, 191, 0.35)',
    gradient: ['#2DD4BF', '#5EEAD4', '#99F6E4'],
  },
};

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function TimerCircle({ progress, timeDisplay, status }: TimerCircleProps) {
  const { settings, isRunning } = useTimerStore();
  
  const statusKey = status as keyof typeof DEFAULT_COLORS;
  const defaultColors = DEFAULT_COLORS[statusKey];
  const glowIntensity = settings.glowIntensity || 0.35;
  
  const colors = settings.useCustomColors
    ? {
        primary: settings.customColors[`${status}Primary` as keyof typeof settings.customColors],
        secondary: settings.customColors[`${status}Secondary` as keyof typeof settings.customColors],
        glow: hexToRgba(
          settings.customColors[`${status}Primary` as keyof typeof settings.customColors],
          glowIntensity
        ),
        gradient: [
          settings.customColors[`${status}Primary` as keyof typeof settings.customColors],
          settings.customColors[`${status}Secondary` as keyof typeof settings.customColors],
          settings.customColors[`${status}Primary` as keyof typeof settings.customColors],
        ],
      }
    : {
        ...defaultColors,
        glow: hexToRgba(defaultColors.primary, glowIntensity),
      };
  
  const radius = 140;
  const strokeWidth = 8;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <div
        className={`absolute rounded-full blur-[100px] ${isRunning ? 'animate-pulse-glow' : ''}`}
        style={{
          width: radius * 2.5,
          height: radius * 2.5,
          background: colors.glow,
        }}
      />

      <div
        className={`absolute rounded-full blur-[60px] ${isRunning ? 'animate-pulse-soft' : ''}`}
        style={{
          width: radius * 1.8,
          height: radius * 1.8,
          background: `${colors.primary}25`,
        }}
      />

      <div
        className={`absolute rounded-full ${isRunning ? 'animate-rotate-slow' : ''}`}
        style={{
          width: radius * 2.2,
          height: radius * 2.2,
          border: `1px solid ${colors.primary}10`,
          opacity: 0.5,
        }}
      />

      <svg
        width={radius * 2}
        height={radius * 2}
        className="transform -rotate-90"
      >
        <defs>
          <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.gradient[0]} />
            <stop offset="50%" stopColor={colors.gradient[1]} />
            <stop offset="100%" stopColor={colors.gradient[2]} />
          </linearGradient>
          <linearGradient id="timerGradientLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={`${colors.gradient[0]}40`} />
            <stop offset="50%" stopColor={`${colors.gradient[1]}40`} />
            <stop offset="100%" stopColor={`${colors.gradient[2]}40`} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="glowSoft">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius + 8}
          fill="transparent"
          stroke="rgba(255, 255, 255, 0.02)"
          strokeWidth={strokeWidth + 8}
        />

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius + 2}
          fill="transparent"
          stroke="rgba(255, 255, 255, 0.04)"
          strokeWidth={strokeWidth + 4}
        />

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth={strokeWidth}
        />

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke="url(#timerGradientLight)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset * 0.95}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-linear"
          style={{
            transformOrigin: 'center',
            opacity: 0.5,
          }}
        />

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke="url(#timerGradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          filter="url(#glow)"
          className="transition-all duration-1000 ease-linear"
          style={{
            transformOrigin: 'center',
          }}
        />

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke={colors.gradient[1]}
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference * 0.02} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          filter="url(#glowSoft)"
          className="transition-all duration-1000 ease-linear"
          style={{
            transformOrigin: 'center',
            opacity: 0.7,
          }}
        />
      </svg>

      <div className="absolute flex flex-col items-center justify-center">
        <div className="relative">
          <span
            className="text-7xl font-light tracking-wider"
            style={{
              fontFamily: "'Space Grotesk', monospace",
              color: '#FFFFFF',
              textShadow: '0 0 60px rgba(255, 255, 255, 0.15), 0 0 20px rgba(255, 255, 255, 0.05)',
            }}
          >
            {timeDisplay}
          </span>
          <div
            className={`absolute inset-0 -z-10 blur-xl ${isRunning ? 'animate-pulse-soft' : ''}`}
            style={{
              background: `${colors.primary}15`,
            }}
          />
        </div>
        <span
          className="text-sm text-white/40 mt-3 tracking-widest uppercase"
          style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '0.2em' }}
        >
          {status === 'focus' ? '专注时间' : status === 'shortBreak' ? '短休息' : '长休息'}
        </span>
      </div>
    </div>
  );
}
