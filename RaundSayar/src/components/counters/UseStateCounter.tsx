import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../atoms';

export const UseStateCounter: React.FC = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.description}>
        useState Hook ile basit state yönetimi
      </Text>
      
      <View style={styles.counterBox}>
        <Text style={styles.label}>Sayaç Değeri:</Text>
        <Text style={styles.count}>{count}</Text>
      </View>

      <View style={styles.buttonRow}>
        <View style={styles.buttonThird}>
          <Button
            title="➖"
            onPress={decrement}
            variant="secondary"
          />
        </View>
        <View style={styles.buttonThird}>
          <Button
            title="➕"
            onPress={increment}
            variant="primary"
          />
        </View>
        <View style={styles.buttonThird}>
          <Button
            title="🔄"
            onPress={reset}
            variant="secondary"
          />
        </View>
      </View>

      <View style={styles.codeBox}>
        <Text style={styles.codeTitle}>💡 Kod Örneği:</Text>
        <Text style={styles.code}>
          const [count, setCount] = useState(0);{'\n'}
          setCount(count + 1); // Artır{'\n'}
          setCount(count - 1); // Azalt{'\n'}
          setCount(0); // Sıfırla
        </Text>
        <Text style={styles.note}>
          ✓ En basit state yönetimi{'\n'}
          ✓ Component içinde lokal{'\n'}
          ✓ Re-render tetikler
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginTop: 20,
  },
  description: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
    textAlign: 'center',
  },
  counterBox: {
    backgroundColor: '#f8fafc',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 8,
  },
  count: {
    fontSize: 48,
    fontWeight: '700',
    color: '#6366f1',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  buttonThird: {
    flex: 1,
  },
  codeBox: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  codeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#6366f1',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  note: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 18,
  },
});
