import { Clone, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useStore, type VillageObject } from "../store";
import { useEffect, useRef } from "react";
import Cabin from "./Cabin";
import type { Group } from "three";
import { place } from "./place";

function Model({ type }: { type: string }) {
  const { scene } = useGLTF(`/models/${type}.glb`);
  return <Clone object={scene} />;
}

function Placed({ id, type, position, rotation, scale }: VillageObject) {
  const selected = useStore((s) => s.selectedId === id);
  const dark = useStore((s) => s.time === "night" || s.time === "sunset");
  const body = useRef<Group>(null);
  const lift = useRef(0);

  useFrame(({ clock }, dt) => {
    const storm =
      useStore.getState().weather === "blizzard" && type !== "cabin";
    lift.current +=
      ((storm ? 1 : 0) - lift.current) * Math.min(1, dt * (storm ? 0.4 : 1.5));
    const a = lift.current ** 2;
    const t = clock.elapsedTime + position[0] * 5 + position[2] * 3;
    body.current!.position.set(
      (Math.sin(1.8 * t) * 0.5 - position[0] * 0.3) * a,
      (1 + Math.sin(t * 1.3) * 0.4) * a,
      (Math.cos(t * 1.8) * 0.5 - position[2] * 0.3) * a,
    );
    body.current!.rotation.set(Math.sin(t * 2) * a, 0, Math.cos(t * 1.6) * a);
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta > 5) return;

        const { walking, selectedId, selectedType, select } =
          useStore.getState();
        if (walking) return;
        if (selectedId === id) select(null);
        else if (selectedId || selectedType) place(e);
        else select(id);
      }}
    >
      {dark && type === "lantern" && (
        <pointLight
          position-y={0.7 * scale}
          color="#ffb347"
          intensity={2}
          distance={2.5}
        />
      )}
      <group ref={body}>
        <group rotation-y={rotation} scale={scale}>
          {type === "cabin" ? <Cabin /> : <Model type={type} />}
        </group>
      </group>
      {selected && (
        <mesh position-y={0.03} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[0.35, 0.4, 32]} />
          <meshBasicMaterial color="#c9a45c" />
        </mesh>
      )}
    </group>
  );
}

export default function PlacedObjects() {
  const objects = useStore((s) => s.objects);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const { deleteSelected, tweakSelected } = useStore.getState();
      if (e.key === "Delete" || e.key === "Backspace") deleteSelected();
      if (e.key === "r") tweakSelected(Math.PI / 8, 0);
      if (e.key === "+" || e.key === "=") tweakSelected(0, 0.1);
      if (e.key === "-") tweakSelected(0, -0.1);
      if (e.key === "Escape" || e.key === "Enter")
        useStore.getState().select(null);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {objects.map((o) => (
        <Placed key={o.id} {...o} />
      ))}
    </>
  );
}
