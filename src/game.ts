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
    });
    useStore.getState().setWalking(true);
  },

  quit: () => set({ on: false, escaping: false, won: false }),
}));

export const isTrapped = () => {
  const { on, got } = useGame.getState();
  return on && got.length < STARS;
};
