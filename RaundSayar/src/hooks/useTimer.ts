import { useState, useEffect, useRef, useCallback } from 'react';
import { TimerConfig, TimerState } from '../types';

export const useTimer = (config: TimerConfig) => {
  const [state, setState] = useState<TimerState>({
    currentRound: 1,
    timeRemaining: 0,
    isRunning: false,
    isPaused: false,
    isBreak: false,
    isCompleted: false,
  });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const remainingTimeRef = useRef<number>(0);

  // Calculate total round duration in seconds
  const getRoundDuration = useCallback(() => {
    return config.roundDurationMinutes * 60 + config.roundDurationSeconds;
  }, [config.roundDurationMinutes, config.roundDurationSeconds]);

  // Calculate total break duration in seconds
  const getBreakDuration = useCallback(() => {
    return config.breakDurationMinutes * 60 + config.breakDurationSeconds;
  }, [config.breakDurationMinutes, config.breakDurationSeconds]);

  // Initialize timer with round duration
  useEffect(() => {
    if (!state.isRunning && !state.isPaused) {
      setState(prev => ({
        ...prev,
        timeRemaining: getRoundDuration(),
      }));
    }
  }, [getRoundDuration, state.isRunning, state.isPaused]);

  // Placeholder for sound playback
  const playSound = useCallback((type: 'roundStart' | 'roundEnd' | 'breakStart' | 'breakEnd' | 'allComplete') => {
    // TODO: Implement sound playback
    console.log(`Playing sound: ${type}`);
  }, []);

  // Start or resume timer
  const start = useCallback(() => {
    if (state.isCompleted) return;

    startTimeRef.current = Date.now();
    remainingTimeRef.current = state.timeRemaining;

    setState(prev => ({
      ...prev,
      isRunning: true,
      isPaused: false,
    }));

    if (state.currentRound === 1 && !state.isPaused) {
      playSound('roundStart');
    }
  }, [state.isCompleted, state.timeRemaining, state.currentRound, state.isPaused, playSound]);

  // Pause timer
  const pause = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setState(prev => ({
      ...prev,
      isRunning: false,
      isPaused: true,
    }));
  }, []);

  // Reset timer to initial state
  const reset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setState({
      currentRound: 1,
      timeRemaining: getRoundDuration(),
      isRunning: false,
      isPaused: false,
      isBreak: false,
      isCompleted: false,
    });
  }, [getRoundDuration]);

  // Main timer logic with drift compensation
  useEffect(() => {
    if (!state.isRunning) return;

    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const newTimeRemaining = Math.max(0, remainingTimeRef.current - elapsed);

      if (newTimeRemaining <= 0) {
        // Timer reached zero
        if (state.isBreak) {
          // Break ended
          playSound('breakEnd');
          
          if (state.currentRound >= config.rounds) {
            // All rounds completed
            playSound('allComplete');
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }
            setState(prev => ({
              ...prev,
              isRunning: false,
              isCompleted: true,
              timeRemaining: 0,
            }));
          } else {
            // Start next round
            const nextRound = state.currentRound + 1;
            const roundDuration = getRoundDuration();
            startTimeRef.current = Date.now();
            remainingTimeRef.current = roundDuration;
            
            playSound('roundStart');
            setState(prev => ({
              ...prev,
              currentRound: nextRound,
              isBreak: false,
              timeRemaining: roundDuration,
            }));
          }
        } else {
          // Round ended
          playSound('roundEnd');
          
          if (state.currentRound >= config.rounds) {
            // Last round completed, no break
            playSound('allComplete');
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }
            setState(prev => ({
              ...prev,
              isRunning: false,
              isCompleted: true,
              timeRemaining: 0,
            }));
          } else {
            // Start break
            const breakDuration = getBreakDuration();
            startTimeRef.current = Date.now();
            remainingTimeRef.current = breakDuration;
            
            playSound('breakStart');
            setState(prev => ({
              ...prev,
              isBreak: true,
              timeRemaining: breakDuration,
            }));
          }
        }
      } else {
        // Update time remaining
        setState(prev => ({
          ...prev,
          timeRemaining: newTimeRemaining,
        }));
      }
    }, 100); // Check every 100ms for smoother updates

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [
    state.isRunning,
    state.isBreak,
    state.currentRound,
    config.rounds,
    getRoundDuration,
    getBreakDuration,
    playSound,
  ]);

  return {
    ...state,
    start,
    pause,
    reset,
    totalRounds: config.rounds,
  };
};
