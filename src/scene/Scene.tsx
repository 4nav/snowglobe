import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Globe from "./Globe";
import Snow from "./Snow";
import Village from "./Village";

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 2, 11], fov: 45 }}>
      <ambientLight intensity={1.2} color="#8f9bff" />
      <directionalLight position={[4, 6, 3]} intensity={1.5} color="#ffe3b0" />

      <Globe />
      <Snow />
      <Village />

      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={14}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}
