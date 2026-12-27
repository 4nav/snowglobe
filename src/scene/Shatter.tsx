import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { DoubleSide, type Group, Vector3 } from "three";
import { useStore } from "../store";
import { STARS, useGame } from "../game";

function Burst() {
  const group = useRef<Group>(null);
  const time = useRef(0);
  const spots = useMemo(
    () =>
      Array.from({ length: 200 }, () => {
        const v = new Vector3().randomDirection();
        v.y = Math.abs(v.y);
        return v.multiplyScalar(3);
      }),
    [],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    time.current += dt;

    group.current!.children.forEach((shard, i) => {
      shard.position.addScaledVector(spots[i], dt * 0.3); // fly outward
      shard.position.y -= time.current * dt * 0.6; // and fall
      shard.rotation.x += dt * 2;
      shard.rotation.y += dt;
    });

    if (time.current > 3) {
      if (useStore.getState().walking)
        useGame.setState({ escaping: true, breaking: false });
      else useGame.getState().quit();
    }
  });

  return (
    <group ref={group}>
      {spots.map((at, i) => (
        <mesh key={i} position={at.toArray()}>
          <circleGeometry args={[0.2, 3]} />
          <meshBasicMaterial
            color="#bcd4ff"
            transparent
            opacity={0.5}
            side={DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Shatter() {
  const { on, got, breaking, escaping } = useGame();
  if (!on || got.length < STARS || escaping) return null;
  if (breaking) return <Burst />;

  return (
    <mesh raycast={() => null}>
      <icosahedronGeometry args={[2.98, 2]} />
      <meshBasicMaterial color="#e8f4ff" wireframe transparent opacity={0.4} />
    </mesh>
  );
}
