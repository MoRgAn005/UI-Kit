import { create } from 'zustand';

// Пример общего состояния, которое доступно в каталоге и шапке.
export const useSelectionStore = create((set) => ({
  items: [],
  add: (product) => set((state) => ({ items: [...state.items, product] })),
  clear: () => set({ items: [] }),
}));
