import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { fromLink } from "./scene/share";

export type VillageObject = {
  id: string;
  type: string;
  position: [number, number, number];
  rotation: number;
  scale: number;
};

export type Time = "morning" | "sunset" | "night";

export type Weather = "clear" | "snow" | "blizzard";

type State = {
  shakes: number;
  shake: () => void;
  objects: VillageObject[];
  selectedType: string | null;
  setSelectedType: (t: string | null) => void;
  addObject: (type: string, x: number, y: number, z: number) => void;
  selectedId: string | null;
  select: (id: string | null) => void;
  moveSelected: (x: number, y: number, z: number) => void;
  deleteSelected: () => void;
  tweakSelected: (turn: number, grow: number) => void;
  reset: () => void;
  time: Time;
  setTime: (t: Time) => void;
  weather: Weather;
  setWeather: (w: Weather) => void;
  wind: number;
  setWind: (n: number) => void;
  walking: boolean;
  setWalking: (w: boolean) => void;
};

const item = (
  type: string,
  x: number,
  z: number,
  scale = 1,
): VillageObject => ({
  id: `start-${type}`,
  type,
  position: [x, -1.5, z],
  rotation: 0,
  scale,
});

const STARTER = [
  item("cabin", 0, 0, 0.9),
  item("tree-snow-a", -1.3, 0.4),
  item("tree-snow-b", 1.2, -0.8),
  item("tree-decorated-snow", 1.4, 0.7),
  item("snowman-hat", -0.7, 1.1, 0.6),
  item("lantern", 0.6, 0.8, 0.7),
  item("bench", -1.2, -0.8, 0.7),
  item("present-a-cube", 0.9, 1.2, 0.5),
];

export const shared = fromLink();

const nowhere = {
  getItem: () => null,
  setItem: () => null,
  removeItem: () => null,
};

export const useStore = create<State>()(
  persist(
    (set) => ({
      shakes: 0,
      shake: () => set((s) => ({ shakes: s.shakes + 1 })),

      objects: shared ?? STARTER,

      selectedType: null,
      setSelectedType: (t) => set({ selectedType: t, selectedId: null }),

      selectedId: null,

      select: (id) =>
        set({ selectedId: shared ? null : id, selectedType: null }),
      moveSelected: (x, y, z) =>
        set((s) => ({
          objects: s.objects.map((o) =>
            o.id === s.selectedId ? { ...o, position: [x, y, z] } : o,
          ),
          selectedId: null,
        })),
      deleteSelected: () =>
        set((s) => ({
          objects: s.objects.filter((o) => o.id !== s.selectedId),
          selectedId: null,
        })),
      tweakSelected: (turn, grow) =>
        set((s) => ({
          objects: s.objects.map((o) =>
            o.id === s.selectedId
              ? {
                  ...o,
                  rotation: o.rotation + turn,
                  scale: Math.min(1.5, Math.max(0.3, o.scale + grow)),
                }
              : o,
          ),
        })),

      addObject: (type, x, y, z) =>
        set((s) => ({
          objects: [
            ...s.objects,
            {
              id: crypto.randomUUID(),
              type,
              position: [x, y, z],
              rotation: 0,
              scale: 0.7,
            },
          ],
        })),

      reset: () => set({ objects: STARTER, selectedId: null }),

      time: "night",
      setTime: (t) => set({ time: t }),

      weather: "snow",
      setWeather: (w) => set({ weather: w }),

      wind: 0,
      setWind: (n) => set({ wind: n }),

      walking: false,
      setWalking: (w) =>
        set({ walking: w, selectedId: null, selectedType: null }),
    }),
    {
      name: "snowglobe",
      partialize: (s) => ({ objects: s.objects }),
      storage: createJSONStorage(() => (shared ? nowhere : localStorage)),
    },
  ),
);
