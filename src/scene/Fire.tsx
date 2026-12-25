import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, CanvasTexture, type Points } from "three";

const n = 250;

const dot = document.createElement("canvas");
dot.width = dot.height = 64;

const ctx = dot.getContext("2d")!;
const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
g.addColorStop(0, "white");
g.addColorStop(1, "transparent");

ctx.fillStyle = g;
ctx.fillRect(0, 0, 64, 64);
const blob = new CanvasTexture(dot);

export default function Fire() {
  const ref = useRef<Points>(null);
  const [pos, col, age, seed] = useMemo(
    () => [
      new Float32Array(3 * n),
      new Float32Array(3 * n),
      Float32Array.from({ length: n }, Math.random),
      Float32Array.from({ length: n }, () => Math.random() * 2 - 1),
    ],
    [],
  );

  useFrame(({ clock }, dt) => {
    for (let i = 0; i < n; ++i) {
      age[i] = (age[i] + Math.min(dt, 0.1) * 1.3) % 1;
      const a = age[i];
      const s = seed[i];

      const sway = Math.sin(clock.elapsedTime * 6 + s * 10) * 0.15 * a;
      pos.set(
        [
          s * 0.9 * (1 - a) + sway,
          a * (2.2 - Math.abs(s)),
          Math.sin(s * 40) * 0.15,
        ],
        i * 3,
      );

      const fade = 1 - a;
      col.set([fade, 0.65 * fade * fade, 0.15 * fade ** 4], i * 3);
    }
    const { position, color } = ref.current!.geometry.attributes;
    position.needsUpdate = color.needsUpdate = true;
  });

  return (
    <group position={[0, -2.45, 0.85]}>
      {[-0.4, 0.4].map((r) => (
        <mesh key={r} rotation={[0, r, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.188, 2, 8]} />
          <meshStandardMaterial color="#3b2112" />
        </mesh>
      ))}
      <points ref={ref} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[col, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={blob}
          size={0.6}
          vertexColors
          transparent
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
