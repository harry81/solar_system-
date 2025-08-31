import { create } from 'zustand';

interface SimulationSpeedStore {
  speed: number;
  setSpeed: (speed: number) => void;
}

export const useSimulationSpeed = create<SimulationSpeedStore>((set) => ({
  speed: 1,
  setSpeed: (speed) => set({ speed }),
}));