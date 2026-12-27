import { Clone, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group, Vector3 } from "three";
import { TrainSmoke } from "./Smoke";

const R = 2.3;
const FLOOR = -1.49;
const SPEED = 0.7;
const SCALE = 0.8;

export const seat = new Vector3();

const CARS: [string, number][] = [
  ["train-locomotive", 0],
  ["train-tender", 0.43],
  ["train-wagon-logs", 0.87],
  ["train-wagon-short", 1.32],
];

function Car({ name }: { name: string }) {
  const { scene } = useGLTF(`/models/${name}.glb`);
  return (
    <group scale={SCALE}>
      <Clone object={scene} />

      {name === "train-locomotive" && (
        <group position={[0.15, 0.35, 0]}>
          <TrainSmoke />
        </group>
      )}
    </group>
  );
}

export default function Train() {
  const cars = useRef<(Group | null)[]>([]);

  useFrame(({ clock }) => {
    CARS.forEach(([, behind], i) => {
      const car = cars.current[i];
      if (!car) return;

      const a = (clock.elapsedTime * SPEED - behind) / R;

      car.position.set(Math.sin(a) * R, FLOOR, Math.cos(a) * R);
      car.rotation.y = a;
      if (i === 1) seat.copy(car.position);
    });
  });

  return (
    <>
      {[R - 0.07, R + 0.07].map((r) => (
        <mesh key={r} position-y={FLOOR} rotation-x={Math.PI / 2}>
          <torusGeometry args={[r, 0.012, 6, 128]} />
          <meshStandardMaterial color="#5b4636" />
        </mesh>
      ))}

      {CARS.map(([name], i) => (
        <group key={name} ref={(g) => void (cars.current[i] = g)}>
          <Car name={name} />
        </group>
      ))}
    </>
  );
}
