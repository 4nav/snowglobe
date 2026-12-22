import { Clone, useGLTF } from "@react-three/drei";

const H = 1;
const TURN = Math.PI / 2;

function Piece({
  name,
  turn = 0,
  y = 0,
  roof = false,
}: {
  name: string;
  turn?: number;
  y?: number;
  roof?: boolean;
}) {
  const { scene } = useGLTF(`/models/${name}.glb`);
  const x = roof ? (turn === 0 ? 0.25 : -0.25) : 0;
  return (
    <Clone
      object={scene}
      position={[x, y, 0]}
      rotation-y={turn * TURN}
      scale={
        roof
          ? [0.5, 0.5, 1]
          : name === "cabin-wall-roof-center"
            ? [1, 0.5, 1]
            : 1
      }
    />
  );
}

export default function Cabin() {
  return (
    <group position={[0, -1.5, 0]} scale={0.9}>
      <Piece name="cabin-door-rotate" turn={0} />
      <Piece name="cabin-window-a" turn={1} />
      <Piece name="cabin-wall" turn={2} />
      <Piece name="cabin-window-b" turn={3} />
      <Piece name="cabin-roof-snow" y={H} roof />
      <Piece name="cabin-roof-snow" y={H} turn={2} roof />{" "}
      <Piece name="cabin-wall-roof-center" y={H} turn={0} />
      <Piece name="cabin-wall-roof-center" y={H} turn={2} />
    </group>
  );
}
