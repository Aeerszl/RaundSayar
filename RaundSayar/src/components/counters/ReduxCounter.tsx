import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { Button } from '../atoms';
import { store, RootState, increment, decrement, reset } from '../../store/reduxStore';

const CounterComponent: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.description}>
        Redux Toolkit ile profesyonel state yönetimi
      </Text>
      
      <View style={styles.counterBox}>
        <Text style={styles.label}>Sayaç Değeri:</Text>
        <Text style={styles.count}>{count}</Text>
      </View>

      <View style={styles.buttonRow}>
        <View style={styles.buttonThird}>
          <Button
            title="➖"
            onPress={() => dispatch(decrement())}
            variant="secondary"
          />
        </View>
        <View style={styles.buttonThird}>
          <Button
            title="➕"
            onPress={() => dispatch(increment())}
            variant="primary"
          />
        </View>
        <View style={styles.buttonThird}>
          <Button
            title="🔄"
            onPress={() => dispatch(reset())}
            variant="danger"
          />
        </View>
      </View>

      <View style={styles.codeBox}>
        <Text style={styles.codeTitle}>📝 Kod Açıklaması:</Text>
        <Text style={styles.code}>
          const counterSlice = createSlice({'{'}
          {'\n'}  name: 'counter',
          {'\n'}  initialState: {'{'} value: 0 {'}'},
          {'\n'}  reducers: {'{'}
          {'\n'}    increment: (state) => {'{'} state.value += 1 {'}'}
          {'\n'}  {'}'}
          {'\n'}{'}'});
          {'\n\n'}const count = useSelector((s) => s.counter.value);
          {'\n'}dispatch(increment());
        </Text>
        <Text style={styles.note}>
          ✓ Enterprise seviye{'\n'}
          ✓ Redux DevTools desteği{'\n'}
          ✓ Middleware sistemi{'\n'}
          ✓ Time-travel debugging{'\n'}
          ✓ Immer ile immutable state
        </Text>
      </View>
    </View>
  );
};

export const ReduxCounter: React.FC = () => {
  return (
    <Provider store={store}>
      <CounterComponent />
    </Provider>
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
    fontSize: 10,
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
