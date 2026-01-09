export interface TimerConfig {
  rounds: number;
  roundDurationMinutes: number;
  roundDurationSeconds: number;
  breakDurationMinutes: number;
  breakDurationSeconds: number;
}

export interface TimerState {
  currentRound: number;
  timeRemaining: number; // in seconds
  isRunning: boolean;
  isPaused: boolean;
  isBreak: boolean;
  isCompleted: boolean;
}

export enum TimerStatus {
  IDLE = 'idle',
  RUNNING = 'running',
  PAUSED = 'paused',
  BREAK = 'break',
  COMPLETED = 'completed',
}

export type SoundType = 'roundStart' | 'roundEnd' | 'breakStart' | 'breakEnd' | 'allComplete';
