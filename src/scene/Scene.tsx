import { Canvas } from "@react-three/fiber";
import Globe from "./Globe";
import Snow from "./Snow";
import PlacedObjects from "./PlaceObjects";
import Lights from "./Lights";
import { Suspense } from "react";
import Room from "./Room";
import Cozy from "./Revamp";
import Walk from "./Walk";
import Train from "./Train";
import Smoke from "./Smoke";
import Fall from "./Fall";
import Stars from "./Stars";
import Finale from "./Finale";
import Yeti from "./Yeti";
import Shatter from "./Shatter";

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
        <Cozy />
        <Stars />
        <Finale />
        <Shatter />
        <Yeti />
        <Fall />
        <Smoke />
        <Train />
      </Suspense>
      <Walk />
    </Canvas>
  );
}
