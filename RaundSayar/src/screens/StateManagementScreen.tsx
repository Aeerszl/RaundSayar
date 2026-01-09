import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from '../components/atoms';
import { UseStateCounter } from '../components/counters/UseStateCounter';
import { ZustandCounter } from '../components/counters/ZustandCounter';
import { ReduxCounter } from '../components/counters/ReduxCounter';

type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
  Timer: undefined;
  StateManagement: undefined;
};

type StateManagementScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'StateManagement'>;
};

type StateType = 'useState' | 'zustand' | 'redux' | null;

export const StateManagementScreen: React.FC<StateManagementScreenProps> = ({ navigation }) => {
  const [selectedState, setSelectedState] = useState<StateType>(null);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}> State Management</Text>
        <Text style={styles.subtitle}>
          Farklı state yönetim çözümlerini deneyin
        </Text>
      </View>

      <View style={styles.content}>
        <Button
          title={selectedState === 'zustand' ? '  Zustand' : ' Zustand'}
          onPress={() => setSelectedState('zustand')}
          variant={selectedState === 'zustand' ? 'primary' : 'secondary'}
        />
        <View style={styles.buttonSpacing} />
        
        <Button
          title={selectedState === 'redux' ? '  Redux' : ' Redux'}
          onPress={() => setSelectedState('redux')}
          variant={selectedState === 'redux' ? 'primary' : 'secondary'}
        />
        <View style={styles.buttonSpacing} />
        
        <Button
          title={selectedState === 'useState' ? '  useState' : ' useState'}
          onPress={() => setSelectedState('useState')}
          variant={selectedState === 'useState' ? 'primary' : 'secondary'}
        />

        {selectedState === 'useState' && <UseStateCounter />}
        {selectedState === 'zustand' && <ZustandCounter />}
        {selectedState === 'redux' && <ReduxCounter />}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
    marginHorizontal: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  buttonSpacing: {
    height: 12,
  },
});
