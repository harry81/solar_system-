import { create } from 'zustand';

interface TimeTravelState {
  timeOffset: number; // in seconds, 0 = present, negative = past, positive = future
  setTimeOffset: (offset: number) => void;
  resetTime: () => void;
}

export const useTimeTravel = create<TimeTravelState>((set) => ({
  timeOffset: 0,
  setTimeOffset: (offset: number) => set({ timeOffset: offset }),
  resetTime: () => set({ timeOffset: 0 }),
}));