import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { type Mesh, RingGeometry } from "three";
import { useStore } from "../store";

const FLOOR = -1.5;
const R = 2.58;

const RATE = {
  clear: 0,
  snow: 1 / 60,
  blizzard: 1 / 20,
};

function lumps() {
  const g = new RingGeometry(0.001, R, 96, 32);
  g.rotateX(-Math.PI / 2);

  const p = g.attributes.position;

  for (let i = 0; i < p.count; ++i) {
    const x = p.getX(i);
    const z = p.getZ(i);

    const bumps =
      Math.sin(x * 4.1 + z * 1.7) * Math.sin(z * 3.3 - x * 1.1) * 0.035 +
      Math.sin(9 * x - 7 * z) * 0.012;

    const bank = (Math.hypot(x, z) / R) ** 4 * 0.06;
    p.setY(i, 0.08 + bumps + bank);
  }

  g.computeVertexNormals();
  return g;
}

export default function Fall() {
  const mesh = useRef<Mesh>(null);
  const depth = useRef(0);
  const geo = useMemo(lumps, []);
  const shakes = useStore((s) => s.shakes);

  useEffect(() => {
    depth.current = 0;
  }, [shakes]);

  useFrame((_, dt) => {
    const { weather } = useStore.getState();

    depth.current = Math.min(
      1,
      depth.current + RATE[weather] * Math.min(0.1, dt),
    );

    const m = mesh.current;
    if (!m) return;

    m.visible = depth.current > 0.03;
    m.scale.y = depth.current;
  });

  return (
    <mesh
      ref={mesh}
      geometry={geo}
      position-y={FLOOR + 0.01}
      raycast={() => null}
    >
      <meshStandardMaterial color="#ffffff" roughness={0.9} />
    </mesh>
  );
}
