import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface TimerDisplayProps {
  minutes: number;
  seconds: number;
  size?: 'small' | 'medium' | 'large';
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  minutes,
  seconds,
  size = 'large',
}) => {
  const formatTime = (value: number): string => {
    return value.toString().padStart(2, '0');
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.time, styles[size]]}>
        {formatTime(minutes)}:{formatTime(seconds)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  time: {
    fontWeight: '700',
    color: '#1e293b',
    fontVariant: ['tabular-nums'],
  },
  small: {
    fontSize: 32,
  },
  medium: {
    fontSize: 48,
  },
  large: {
    fontSize: 72,
  },
});
