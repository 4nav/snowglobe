import { Clone, useGLTF } from "@react-three/drei";
import { useStore, type VillageObject } from "../store";
import { useEffect } from "react";
import Cabin from "./Cabin";

function Model({ type }: { type: string }) {
  const { scene } = useGLTF(`/models/${type}.glb`);
  return <Clone object={scene} />;
}

function Placed({ id, type, position, rotation, scale }: VillageObject) {
  const selected = useStore((s) => s.selectedId === id);
  const dark = useStore((s) => s.time === "night" || s.time === "sunset");

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta <= 5) useStore.getState().select(selected ? null : id);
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
      <group rotation-y={rotation} scale={scale}>
        {type === "cabin" ? <Cabin /> : <Model type={type} />}
      </group>{" "}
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
