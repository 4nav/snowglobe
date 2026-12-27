import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Group } from "three";
import { useStore } from "../store";
import { isTrapped, useGame } from "../game";
import { Clone, useGLTF } from "@react-three/drei";

const FEET = -1.5;

function Hunter() {
  const yeti = useRef<Group>(null);
  const stun = useRef(5);
  const shakes = useStore((s) => s.shakes);
  const first = useRef(shakes);
  const { scene } = useGLTF("/models/nutcracker.glb");

  useEffect(() => {
    if (shakes !== first.current) stun.current = 4;
  }, [shakes]);

  useFrame(({ camera, clock }, delta) => {
    const g = yeti.current!;
    const dt = Math.min(delta, 0.1);
    const { weather } = useStore.getState();
    const storm = weather === "blizzard";
    const p = camera.position;

    const dx = p.x - g.position.x;
    const dz = p.z - g.position.z;
    const d = Math.hypot(dx, dz);

    g.rotation.y = Math.atan2(dx, dz);

    const y = storm ? Math.max(FEET, p.y - 0.4) : FEET;
    g.position.y += (y - g.position.y) * Math.min(1, dt * 1.5);

    if (stun.current > 0) {
      stun.current -= dt;
      g.rotation.z = Math.sin(clock.elapsedTime * 20) * 0.1;
      return;
    }

    g.rotation.z = Math.sin(clock.elapsedTime * (storm ? 12 : 6)) * 0.08;

    const step = Math.min(d, (storm ? 0.75 : 0.35) * dt);

    if (d > 0) {
      g.position.x += (dx / d) * step;
      g.position.z += (dz / d) * step;
    }

    const { riding, got } = useGame.getState();

    if (!riding && d < 0.35 && Math.abs(p.y - (g.position.y + 0.35)) < 0.5) {
      useGame.setState({ got: got.slice(0, -1) });

      g.position.set(p.x > 0 ? -1.8 : 1.8, FEET, p.z > 0 ? -1 : 1);
      stun.current = 3;
    }
  });

  return (
    <group ref={yeti} position={[0, FEET, -2]}>
      <Clone object={scene} scale={0.7} />
    </group>
  );
}

export default function Yeti() {
  const on = useGame((s) => s.on);
  const got = useGame((s) => s.got.length);

  return on && got < 5 && isTrapped() ? <Hunter /> : null;
}
