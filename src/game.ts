import { create } from "zustand";
import { useStore } from "./store";

export const STARS = 5;

type Game = {
  on: boolean;
  riding: boolean;
  escaping: boolean;
  won: boolean;
  got: number[];
  shakesAtStart: number;
  start: () => void;
  quit: () => void;
  startedAt: number;
  seconds: number;
};

export const useGame = create<Game>()((set) => ({
  on: false,
  riding: false,
  escaping: false,
  won: false,
  got: [],
  shakesAtStart: 0,

  start: () => {
    set({
      on: true,
      escaping: false,
      won: false,
      got: [],
      shakesAtStart: useStore.getState().shakes,
      startedAt: Date.now(),
    });
    useStore.getState().setWalking(true);
  },

  quit: () => set({ on: false, escaping: false, won: false }),

  startedAt: 0,

  seconds: 0,
}));

export const isTrapped = () => {
  const { on, got } = useGame.getState();
  return on && got.length < STARS;
};
