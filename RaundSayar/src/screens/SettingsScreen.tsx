import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Play } from 'lucide-react-native';
import { Button, InputField } from '../components/atoms';
import { TimerConfig } from '../types';

type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
  Timer: { config: TimerConfig };
};

type SettingsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Settings'>;
};

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const [rounds, setRounds] = useState('10');
  const [roundMinutes, setRoundMinutes] = useState('3');
  const [roundSeconds, setRoundSeconds] = useState('0');
  const [breakMinutes, setBreakMinutes] = useState('1');
  const [breakSeconds, setBreakSeconds] = useState('0');

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateInputs = (): boolean => {
    const newErrors: Record<string, string> = {};

    const roundsNum = parseInt(rounds);
    if (!rounds || isNaN(roundsNum) || roundsNum < 1) {
      newErrors.rounds = 'En az 1 raund olmalı';
    } else if (roundsNum > 99) {
      newErrors.rounds = 'Maksimum 99 raund';
    }

    const roundMin = parseInt(roundMinutes);
    const roundSec = parseInt(roundSeconds);
    if (isNaN(roundMin) || roundMin < 0 || roundMin > 59) {
      newErrors.roundMinutes = '0-59 arası olmalı';
    }
    if (isNaN(roundSec) || roundSec < 0 || roundSec > 59) {
      newErrors.roundSeconds = '0-59 arası olmalı';
    }
    if (roundMin === 0 && roundSec === 0) {
      newErrors.roundDuration = 'Raund süresi 0 olamaz';
    }

    const breakMin = parseInt(breakMinutes);
    const breakSec = parseInt(breakSeconds);
    if (isNaN(breakMin) || breakMin < 0 || breakMin > 59) {
      newErrors.breakMinutes = '0-59 arası olmalı';
    }
    if (isNaN(breakSec) || breakSec < 0 || breakSec > 59) {
      newErrors.breakSeconds = '0-59 arası olmalı';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleStart = () => {
    if (!validateInputs()) {
      return;
    }

    const config: TimerConfig = {
      rounds: parseInt(rounds),
      roundDurationMinutes: parseInt(roundMinutes),
      roundDurationSeconds: parseInt(roundSeconds),
      breakDurationMinutes: parseInt(breakMinutes),
      breakDurationSeconds: parseInt(breakSeconds),
    };

    navigation.navigate('Timer', { config });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
      enabled={Platform.OS === 'ios'}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Raund Ayarları</Text>
          <Text style={styles.description}>
            Antrenmanınızı özelleştirin
          </Text>

          <View style={styles.section}>
            <InputField
              label="🔄 Raund Sayısı"
              value={rounds}
              onChangeText={setRounds}
              keyboardType="numeric"
              placeholder="10"
              error={errors.rounds}
            />

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              ⏱️ Raund Süresi
            </Text>
            <View style={styles.row}>
              <View style={styles.halfInput}>
                <InputField
                  label="Dakika"
                  value={roundMinutes}
                  onChangeText={setRoundMinutes}
                  keyboardType="numeric"
                  placeholder="3"
                  error={errors.roundMinutes}
                />
              </View>
              <View style={styles.halfInput}>
                <InputField
                  label="Saniye"
                  value={roundSeconds}
                  onChangeText={setRoundSeconds}
                  keyboardType="numeric"
                  placeholder="0"
                  error={errors.roundSeconds}
                />
              </View>
            </View>
            {errors.roundDuration && (
              <Text style={styles.errorText}>{errors.roundDuration}</Text>
            )}

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              ☕ Mola Süresi
            </Text>
            <View style={styles.row}>
              <View style={styles.halfInput}>
                <InputField
                  label="Dakika"
                  value={breakMinutes}
                  onChangeText={setBreakMinutes}
                  keyboardType="numeric"
                  placeholder="1"
                  error={errors.breakMinutes}
                />
              </View>
              <View style={styles.halfInput}>
                <InputField
                  label="Saniye"
                  value={breakSeconds}
                  onChangeText={setBreakSeconds}
                  keyboardType="numeric"
                  placeholder="0"
                  error={errors.breakSeconds}
                />
              </View>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="Başlat"
              onPress={handleStart}
              icon={<Play size={24} color="#fff" fill="#fff" />}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 32,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  buttonContainer: {
    marginTop: 8,
    marginBottom: 40,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: -12,
    marginBottom: 8,
  },
});
