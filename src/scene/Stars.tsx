import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group, Vector3 } from "three";
import { useStore } from "../store";
import { useGame } from "../game";

const SPOTS: [number, number, number][] = [
  [-1.9, -1.2, 1.0],
  [0, -0.6, 2.3],
  [1.3, -0.3, -0.7],
  [0, 0.05, 0],
  [1.7, -1.2, -1.3],
];

const REACH = [0.28, 0.28, 0.35, 0.45, 0.28];
const spot = new Vector3();

export default function Stars() {
  const group = useRef<Group>(null);
  const { on, got, shakesAtStart } = useGame();
  const shaken = useStore((s) => s.shakes) > shakesAtStart;

  useFrame(({ camera }, dt) => {
    group.current?.children.forEach((star) => {
      star.rotation.y += dt * 2;

      const i = star.userData.i as number;

      if (camera.position.distanceTo(spot.set(...SPOTS[i])) < REACH[i]) {
        useGame.setState((s) =>
          s.got.includes(i) ? s : { got: [...s.got, i] },
        );
      }
    });
  });

  if (!on) return null;

  return (
    <group ref={group}>
      {SPOTS.map((at, i) =>
        got.includes(i) || (i == 4 && !shaken) ? null : (
          <mesh key={i} position={at} userData={{ i }}>
            <octahedronGeometry args={[0.1]} />
            <meshBasicMaterial color="#ffd34d" />
          </mesh>
        ),
      )}
    </group>
  );
}
