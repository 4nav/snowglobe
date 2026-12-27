import { create } from "zustand";
import { useStore } from "./store";

export const STARS = 5;

type Game = {
  on: boolean;
  riding: boolean;
  got: number[];
  shakesAtStart: number;
  start: () => void;
  quit: () => void;
};

export const useGame = create<Game>()((set) => ({
  on: false,
  riding: false,
  got: [],
  shakesAtStart: 0,

  start: () => {
    set({
      on: true,
      got: [],
      shakesAtStart: useStore.getState().shakes,
    });
    useStore.getState().setWalking(true);
  },

  quit: () => set({ on: false }),
}));

export const isTrapped = () => {
  const { on, got } = useGame.getState();
  return on && got.length < STARS;
};
