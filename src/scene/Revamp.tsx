import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { BackSide, PointLight } from "three";
import { useStore } from "../store";
import { Clone, useGLTF } from "@react-three/drei";
import Fire from "./Fire";
import Decor from "./Decor";

const OUTSIDE = {
  morning: "#a9c4e0",
  sunset: "#d97757",
  night: "#1d2747",
};

const BULBS = ["#ffcf7a", "#ff6b5e", "#8fe0a0"];

function Box({
  at,
  size,
  color,
}: {
  at: [number, number, number];
  size: [number, number, number];
  color: string;
}) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Deco({
  name,
  at,
  scale = 2,
}: {
  name: string;
  at: [number, number, number];
  scale?: number;
}) {
  const { scene } = useGLTF(`/models/${name}.glb`);
  return <Clone object={scene} position={at} scale={scale} />;
}

function Fireplace() {
  const light = useRef<PointLight>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    light.current!.intensity = 60 + Math.sin(11 * t) * 8 + Math.sin(t * 23) * 6;
  });
  return (
    <group position={[-10, -2, -12]} rotation-y={0.5}>
      <Box at={[0, -1.5, 0]} size={[5, 6, 1]} color="#8a4a38" />
      <Box at={[0, 1.7, 0.2]} size={[6, 0.4, 1.6]} color="#4a2c1a" />
      <Box at={[0, -1.3, 0.52]} size={[2.8, 2.8, 0.05]} color="#140b08" />
      <Fire />
      <Deco name="sock-red-cane" at={[-2.1, 0.3, 1.1]} />
      <Deco name="sock-green-cane" at={[2.1, 0.3, 1.1]} />
      <Deco name="wreath-decorated" at={[0, 2.6, 0.6]} scale={3} />
      <Deco name="nutcracker" at={[-2.2, 1.9, 0.3]} />
      <Deco name="nutcracker" at={[2.2, 1.9, 0.3]} />
      <pointLight
        ref={light}
        position={[0, -1, 2]}
        color="#ff8a3d"
        distance={20}
      />
    </group>
  );
}

function Window() {
  const time = useStore((s) => s.time);
  return (
    <group position={[10, 1, -12]} rotation-y={-0.5}>
      <mesh>
        <planeGeometry args={[5, 6]} />
        <meshBasicMaterial color={OUTSIDE[time]} />
      </mesh>
      {[-2.5, 0, 2.5].map((x) => (
        <Box key={x} at={[x, 0, 0.1]} size={[0.25, 6.2, 0.2]} color="#e9dcc0" />
      ))}
      {[-3, 0, 3].map((y) => (
        <Box key={y} at={[0, y, 0.1]} size={[5.2, 0.25, 0.2]} color="#e9dcc0" />
      ))}
    </group>
  );
}

export default function Cozy() {
  return (
    <>
      <mesh position-y={3}>
        <cylinderGeometry args={[20, 20, 24, 48, 1, true]} />
        <meshStandardMaterial color="#7a3f3a" side={BackSide} />
      </mesh>
      <mesh position-y={-6.5} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[20, 48]} />
        <meshStandardMaterial color="#4a2e22" />
      </mesh>
      <mesh position-y={-4.8}>
        <cylinderGeometry args={[1, 1.6, 3.4, 24]} />
        <meshStandardMaterial color="#4a2c1a" />
      </mesh>
      <Fireplace />
      <Window />
      <Decor />
      {Array.from({ length: 36 }, (_, i) => {
        const a = (i / 36) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(a) * 2.98,
              -2.05 + Math.sin(9 * a) * 0.12,
              Math.sin(a) * 2.98,
            ]}
          >
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial color={BULBS[i % 3]} />
          </mesh>
        );
      })}
    </>
  );
}
