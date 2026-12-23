import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Globe from "./Globe";
import Snow from "./Snow";
import PlacedObjects from "./PlaceObjects";
import Lights from "./Lights";
import { Suspense } from "react";
import Room from "./Room";

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 11], fov: 45 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Lights />
      <Globe />
      <Snow />
      <Suspense fallback={null}>
        <PlacedObjects />
        <Room />
      </Suspense>
      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={14}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}
