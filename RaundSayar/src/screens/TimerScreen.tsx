import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Play, CirclePause, RotateCcw } from 'lucide-react-native';
import { Button, TimerDisplay } from '../components/atoms';
import { TimerConfig } from '../types';
import { useTimer } from '../hooks/useTimer';

type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
  Timer: { config: TimerConfig };
};

type TimerScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Timer'>;
  route: RouteProp<RootStackParamList, 'Timer'>;
};

export const TimerScreen: React.FC<TimerScreenProps> = ({ navigation, route }) => {
  const { config } = route.params;
  const {
    currentRound,
    timeRemaining,
    isRunning,
    isPaused,
    isBreak,
    isCompleted,
    start,
    pause,
    reset,
    totalRounds,
  } = useTimer(config);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const handleReset = () => {
    Alert.alert(
      'Zamanlayıcıyı Sıfırla',
      'Tüm ilerlemeyi sıfırlamak istediğinizden emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sıfırla',
          style: 'destructive',
          onPress: reset,
        },
      ]
    );
  };

  const handleBack = () => {
    if (isRunning || isPaused) {
      Alert.alert(
        'Geri Dön',
        'Zamanlayıcı çalışıyor. Yine de çıkmak istiyor musunuz?',
        [
          { text: 'Hayır', style: 'cancel' },
          {
            text: 'Evet',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      if (!isRunning && !isPaused) {
        return;
      }

      e.preventDefault();
      
      Alert.alert(
        'Geri Dön',
        'Zamanlayıcı çalışıyor. Yine de çıkmak istiyor musunuz?',
        [
          { text: 'Hayır', style: 'cancel' },
          {
            text: 'Evet',
            onPress: () => navigation.dispatch(e.data.action),
          },
        ]
      );
    });

    return unsubscribe;
  }, [navigation, isRunning, isPaused]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, isBreak && styles.breakBadge]}>
            <Text style={styles.statusText}>
              {isCompleted ? '✅ Tamamlandı' : isBreak ? '☕ Mola' : '🥊 Raund'}
            </Text>
          </View>
        </View>

        <Text style={styles.roundInfo}>
          Raund {currentRound} / {totalRounds}
        </Text>
      </View>

      <View style={styles.timerContainer}>
        <View style={[styles.timerCircle, isBreak && styles.breakCircle]}>
          <TimerDisplay minutes={minutes} seconds={seconds} size="large" />
        </View>
      </View>

      <View style={styles.controls}>
        {!isCompleted && (
          <>
            <View style={styles.mainControl}>
              {!isRunning ? (
                <Button
                  title={isPaused ? 'Devam Et' : 'Başlat'}
                  onPress={start}
                  style={styles.mainButton}
                  icon={<Play size={24} color="#fff" fill="#fff" />}
                />
              ) : (
                <Button
                  title="Duraklat"
                  onPress={pause}
                  variant="secondary"
                  style={styles.mainButton}
                  icon={<CirclePause size={24} color="#475569" />}
                />
              )}
            </View>

            <Button
              title="Sıfırla"
              onPress={handleReset}
              variant="danger"
              icon={<RotateCcw size={20} color="#fff" />}
            />
          </>
        )}

        {isCompleted && (
          <View style={styles.completedContainer}>
            <Text style={styles.completedText}>
              🎉 Tebrikler! Tüm raundları tamamladınız!
            </Text>
            <Button
              title="Yeni Antrenman"
              onPress={() => navigation.navigate('Settings')}
              style={styles.mainButton}
            />
            <Button
              title="Ana Sayfa"
              onPress={() => navigation.navigate('Home')}
              variant="secondary"
            />
          </View>
        )}
      </View>

      <View style={styles.info}>
        <InfoCard
          title="Raund Süresi"
          value={`${config.roundDurationMinutes}:${config.roundDurationSeconds
            .toString()
            .padStart(2, '0')}`}
        />
        <InfoCard
          title="Mola Süresi"
          value={`${config.breakDurationMinutes}:${config.breakDurationSeconds
            .toString()
            .padStart(2, '0')}`}
        />
      </View>
    </View>
  );
};

const InfoCard: React.FC<{ title: string; value: string }> = ({ title, value }) => (
  <View style={styles.infoCard}>
    <Text style={styles.infoTitle}>{title}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 24,
  },
  header: {
    marginTop: 20,
    alignItems: 'center',
  },
  statusContainer: {
    marginBottom: 16,
  },
  statusBadge: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  breakBadge: {
    backgroundColor: '#f59e0b',
  },
  statusText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  roundInfo: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerCircle: {
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#e0e7ff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 8,
    borderColor: '#6366f1',
  },
  breakCircle: {
    backgroundColor: '#fef3c7',
    borderColor: '#f59e0b',
  },
  controls: {
    gap: 12,
    marginBottom: 20,
  },
  mainControl: {
    marginBottom: 8,
  },
  mainButton: {
    minHeight: 64,
  },
  completedContainer: {
    gap: 12,
    alignItems: 'center',
  },
  completedText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 12,
  },
  info: {
    flexDirection: 'row',
    gap: 12,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
});
