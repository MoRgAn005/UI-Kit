import { create } from 'zustand';

export const pickupPoints = [
  { id: 1, labelKey: 'map.point1', coords: [55.0308, 82.9204] },
  { id: 2, labelKey: 'map.point2', coords: [55.0661, 82.9351] },
  { id: 3, labelKey: 'map.point3', coords: [54.9897, 82.9029] },
];

export const useLocationStore = create((set) => ({
  selectedPoint: null,
  foundAddress: null,
  selectPoint: (point) => set({ selectedPoint: point }),
  setFoundAddress: (point) => set({ foundAddress: point, selectedPoint: point }),
  clearFoundAddress: () => set((state) => ({
    foundAddress: null,
    selectedPoint: state.selectedPoint?.id === 'address' ? null : state.selectedPoint,
  })),
}));

export function getPointName(point, t) {
  return point.labelKey ? t(point.labelKey) : point.label;
}
