import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from '../components/atoms';

type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
  Timer: undefined;
  StateManagement: undefined;
};

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⏱️ Raund Sayar</Text>
        <Text style={styles.subtitle}>
          Antrenmanlarınızı düzenleyin ve takip edin
        </Text>
      </View>

      <View style={styles.illustrationContainer}>
        <Image 
          source={require('../../assets/boxing3.png')}
          style={styles.boxingImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.buttonContainer}>
        {/* <Button
          title="🔧 State Management Deneme"
          onPress={() => navigation.navigate('StateManagement')}
          variant="secondary"
        />
        <View style={styles.buttonSpacing} /> */}
        <TouchableOpacity 
          style={styles.roundedButton}
          onPress={() => navigation.navigate('Settings')}
          activeOpacity={0.8}
        >
          <Image 
            source={require('../../assets/hayto2.png')} 
            style={styles.buttonIcon} 
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.buttonText}>Başla</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Raund sayısı, süre ve mola ayarlarınızı yaparak başlayın
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 24,
  },
  header: {
    marginTop: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boxingImage: {
    width: 250,
    height: 250,
  },
  placeholderText: {
    fontSize: 120,
  },
  buttonContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  roundedButton: {
    width: 110,
    height: 110,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#000',
    backgroundColor: '#000000ff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  buttonIcon: {
    width: 135,
    height: 135,
    marginLeft: 15,
        marginTop: -60,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginTop: 12,
  },
  buttonSpacing: {
    height: 12,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
  },
});
