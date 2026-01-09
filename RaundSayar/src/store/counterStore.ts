// Zustand kullanarak bir React sayaç uygulaması oluşturun
// 0'dan başlayan bir sayaç durumuna sahip bir Zustand deposu oluşturun
// Sayacı 1 artırmak için bir artırma fonksiyonu ekleyin
// Depoyu bir React fonksiyonel bileşeni içinde kullanın
// Sayacı görüntüleyin ve artırmak için bir düğme ekleyin
// Kodu basit ve minimal tutun

import { create } from 'zustand';

interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
