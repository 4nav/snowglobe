import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh, MeshStandardMaterial } from "three";
import { useStore } from "../store";

const PUFFS = 6;
const TOP = 1.75;

function Chimney() {
  const puffs = useRef<(Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const { wind, weather } = useStore.getState();
    const gust = weather === "blizzard" ? 3 : 1;

    puffs.current.forEach((m, i) => {
      if (!m) return;

      const t = (clock.elapsedTime * 0.25 + i / PUFFS) % 1;

      m.position.set(
        0.25 + t * t * wind * gust * 0.5,
        TOP + t * 0.9,
        -0.15 + Math.sin(t * 6 + i) * 0.05,
      );

      m.scale.setScalar(0.06 + t * 0.14);

      (m.material as MeshStandardMaterial).opacity = 0.6 * (1 - t);
    });
  });

  return (
    <>
      <mesh position={[0.25, TOP - 0.2, -0.15]}>
        <boxGeometry args={[0.18, 0.4, 0.18]} />
        <meshStandardMaterial color="#8a3b2e" />
      </mesh>

      {Array.from({ length: PUFFS }, (_, i) => (
        <mesh key={i} ref={(m) => void (puffs.current[i] = m)}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#d9dbe6"
            transparent
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  );
}

export function TrainSmoke() {
  const puffs = useRef<(Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    puffs.current.forEach((m, i) => {
      if (!m) return;

      const t = (clock.elapsedTime * 0.6 + i / PUFFS) % 1;

      m.position.set(t * 0.35, t * 0.8, 0);

      m.scale.setScalar(0.04 + t * 0.12);
      (m.material as MeshStandardMaterial).opacity = 0.7 * (1 - t);
    });
  });

  return (
    <>
      {Array.from({ length: PUFFS }, (_, i) => (
        <mesh key={i} ref={(m) => void (puffs.current[i] = m)}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#d9dbe6"
            transparent
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  );
}

export default function Smoke() {
  const objects = useStore((s) => s.objects);

  return objects
    .filter((o) => o.type === "cabin")
    .map((o) => (
      <group
        key={o.id}
        position={o.position}
        rotation-y={o.rotation}
        scale={o.scale * 0.9}
      >
        <Chimney />
      </group>
    ));
}
