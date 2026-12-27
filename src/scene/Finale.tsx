import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";
import { useGame } from "../game";

export const ROOM_EYE = -6.2;
export const ROOM_START: [number, number, number] = [0, ROOM_EYE, 5];

const GOAL = { x: -8.56, z: -9.37 };
const BALLS = ["#c0392b", "#d4a13a", "#2f7d5b", "#35507a"];

export default function Finale() {
  const balls = useRef<Group>(null);
  const escaping = useGame((s) => s.escaping);

  useFrame(({ clock, camera }) => {
    const p = camera.position;

    balls.current?.children.forEach((ball, i) => {
      const f = 0.3 + i * 0.16;

      const s = Math.sin(clock.elapsedTime * (0.9 + i * 0.25) + i * 2) * 4;

      ball.position.set(
        ROOM_START[0] + (GOAL.x - ROOM_START[0]) * f + 0.86 * s,
        -6.1,
        ROOM_START[2] + (GOAL.z - ROOM_START[2]) * f - 0.51 * s,
      );

      ball.rotation.z = -s / 0.4;

      const hit =
        Math.hypot(p.x - ball.position.x, p.z - ball.position.z) < 0.55;
      if (hit && !useGame.getState().won) {
        p.set(...ROOM_START);
      }
    });

    if (escaping && Math.hypot(p.x - GOAL.x, p.z - GOAL.z) < 1.3) {
      if (!useGame.getState().won) {
        useGame.setState((s) => ({
          won: true,
          seconds: Math.round((Date.now() - s.startedAt) / 1000),
        }));
      }
    }
  });

  if (!escaping) return null;

  return (
    <group ref={balls}>
      {BALLS.map((c) => (
        <mesh key={c}>
          <sphereGeometry args={[0.4, 24, 16]} />
          <meshStandardMaterial color={c} metalness={0.6} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}
