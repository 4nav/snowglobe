import { create } from "zustand";

export const useStore = create<{ shakes: number; shake: () => void }>(
  (set) => ({
    shakes: 0,
    shake: () => set((s) => ({ shakes: s.shakes + 1 })),
  }),
);
