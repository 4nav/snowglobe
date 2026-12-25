import type { ThreeEvent } from "@react-three/fiber";
import { useStore } from "../store";

export function place(e: ThreeEvent<MouseEvent>) {
  const { walking, selectedId, selectedType, moveSelected, addObject } =
    useStore.getState();

  if (walking) return;

  const up =
    e.face?.normal.clone().transformDirection(e.object.matrixWorld).y ?? 0;

  if (up < 0.5) return;

  const { x, y, z } = e.point;
  if (selectedId) moveSelected(x, y, z);
  else if (selectedType) addObject(selectedType, x, y, z);
}
