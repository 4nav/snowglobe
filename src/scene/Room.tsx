import { Clone, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Group } from "three";
import { useStore } from "../store";

const TABLE = -2.6;

function Candle() {
  const [lit, setLit] = useState(true);

  return (
    <group
      position={[4.3, TABLE, 0.8]}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta <= 5) setLit(!lit);
      }}
    >
      <mesh position-y={0.6}>
        <cylinderGeometry args={[0.3, 0.3, 1.2, 24]} />
        <meshStandardMaterial color="#e9e0c9" />
      </mesh>
      {lit && (
        <>
          <mesh position-y={1.42} scale={[1, 2, 1]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial color="#ffc15e" />
          </mesh>
          <pointLight
            position-y={1.6}
            color="#ffa540"
            intensity={12}
            distance={9}
          />
        </>
      )}
    </group>
  );
}

function Gift({ name, x, z }: { name: string; x: number; z: number }) {
  const { scene } = useGLTF(`/models/${name}.glb`);
  const ref = useRef<Group>(null);
  const hop = useRef(0);

  useFrame((_, dt) => {
    hop.current = Math.max(0, hop.current - dt);
    ref.current!.position.y = TABLE + Math.sin(hop.current * 2 * Math.PI) * 0.8;
  });

  return (
    <group
      ref={ref}
      position={[x, TABLE, z]}
      scale={2}
      onClick={(e) => {
        e.stopPropagation();
        hop.current = 0.5;
      }}
    >
      <Clone object={scene} />
    </group>
  );
}

export default function Room() {
  return (
    <>
      <mesh
        position-y={TABLE - 0.25}
        onClick={(e) => {
          e.stopPropagation();
          if (e.delta <= 5) useStore.getState().shake();
        }}
      >
        {" "}
        <cylinderGeometry args={[7, 7, 0.5, 64]} />
        <meshStandardMaterial color="#5a3a28" roughness={0.8} />
      </mesh>
      <Candle />
      <Gift name="present-a-cube" x={-4.2} z={1} />
      <Gift name="present-b-round" x={-3.6} z={2.6} />
    </>
  );
}
