import { create } from "zustand";
import { useStore } from "./store";

export const STARS = 5;

type Game = {
  on: boolean;
  riding: boolean;
  escaping: boolean;
  breaking: boolean;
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
      riding: false,
      escaping: false,
      breaking: false,
      won: false,
      got: [],
      shakesAtStart: useStore.getState().shakes,
      startedAt: Date.now(),
      seconds: 0,
    });
    useStore.getState().setWalking(true);
  },

  quit: () => set({ on: false, escaping: false, breaking: false, won: false }),

  startedAt: 0,

  seconds: 0,

  breaking: false,
}));

export const isTrapped = () => {
  const { on, got } = useGame.getState();
  return on && got.length < STARS;
};
