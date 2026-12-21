import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 4, 9], fov: 45 }}>
      <ambientLight intensity={0.6} color="#8f9bff" />
      <directionalLight position={[4, 6, 3]} intensity={1.5} color="#ffe3b0" />

      <mesh rotation-x={-Math.PI / 2}>
        <circleGeometry args={[3, 48]} />
        <meshStandardMaterial color="#eef2ff" />
      </mesh>

      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={14}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}
