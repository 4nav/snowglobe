import { Clone, useGLTF } from "@react-three/drei";

type V = [number, number, number];
const FLOOR = -6.5;
const CEIL = 10;

function M({
  name,
  at,
  scale = 4,
  turn = 0,
}: {
  name: string;
  at: V;
  scale?: number;
  turn?: number;
}) {
  const { scene } = useGLTF(`/models/${name}.glb`);
  return <Clone object={scene} position={at} scale={scale} rotation-y={turn} />;
}

function B({ at, size, color }: { at: V; size: V; color: string }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export default function Decor() {
  return (
    <>
      <mesh position-y={CEIL} rotation-x={Math.PI / 2}>
        <circleGeometry args={[20, 48]} />
        <meshStandardMaterial color="#8a5a3c" />
      </mesh>
      {[-12, -4, 4, 12].map((z) => (
        <B
          key={z}
          at={[0, CEIL - 0.4, z]}
          size={[30, 0.8, 1]}
          color="#3f2417"
        />
      ))}

      {[-9, 9].map((x) => (
        <group key={x} position={[x, 6, -2]}>
          <B at={[0, 2.2, 0]} size={[0.06, 3.6, 0.06]} color="#222" />
          <M name="lantern-hanging" at={[0, 0, -0.8]} />{" "}
          <pointLight color="#ffb866" intensity={60} distance={20} />
        </group>
      ))}

      {[
        [11, "#8e2f2a"],
        [9.5, "#e3cfa3"],
        [8.5, "#2f5743"],
      ].map(([r, c], i) => (
        <mesh
          key={i}
          position-y={FLOOR + 0.02 * (i + 1)}
          rotation-x={-Math.PI / 2}
        >
          <circleGeometry args={[r as number, 64]} />
          <meshStandardMaterial color={c as string} />
        </mesh>
      ))}

      <M name="tree-decorated" at={[15, FLOOR, 2]} scale={7} />
      <M name="present-a-cube" at={[13, FLOOR, 4]} scale={7} />
      <M name="present-b-rectangle" at={[14, FLOOR, -1]} />
      <M name="present-b-round" at={[12.5, FLOOR, 1]} scale={3} />

      <M name="train-locomotive" at={[-6, FLOOR, 8]} turn={1.8} />
      <M name="train-wagon-logs" at={[-8.5, FLOOR, 7]} turn={1.9} />
      <M name="sled" at={[7, FLOOR, 11]} turn={-0.6} />
      <M name="reindeer" at={[-13, FLOOR, -5]} turn={1} />

      <group position={[-11, FLOOR, -4]} rotation-y={0.9}>
        <B at={[0, 1.2, 0]} size={[4, 1.4, 3.5]} color="#7c2d2d" />
        <B at={[0, 3, -1.4]} size={[4, 3, 0.9]} color="#7c2d2d" />
        {[-2.2, 2.2].map((x) => (
          <B key={x} at={[x, 1.8, 0]} size={[0.8, 2, 3.5]} color="#6b2525" />
        ))}
      </group>

      <group position={[-17, FLOOR, 4]} rotation-y={Math.PI / 2}>
        <B at={[0, 4, -0.5]} size={[7, 8, 0.3]} color="#3f2417" />
        {[0.2, 2.8, 5.4, 8].map((y) => (
          <B key={y} at={[0, y, 0]} size={[7, 0.3, 1.4]} color="#5a3420" />
        ))}
        {Array.from({ length: 36 }, (_, i) => {
          const h = 1.4 + ((i * 7) % 5) * 0.18;
          return (
            <B
              key={i}
              at={[
                -2.9 + (i % 12) * 0.52,
                0.35 + Math.floor(i / 12) * 2.6 + h / 2,
                0,
              ]}
              size={[0.4, h, 1]}
              color={["#9d2f2a", "#2f5743", "#c9a45c", "#35507a"][i % 4]}
            />
          );
        })}
      </group>

      <group position={[0, FLOOR, 19.4]} rotation-y={Math.PI}>
        <B at={[0, 5, 0]} size={[6.6, 10, 0.3]} color="#e9dcc0" />
        <B at={[0, 4.8, 0.2]} size={[5.6, 9.4, 0.3]} color="#2f5743" />
        <B at={[2, 4.5, 0.5]} size={[0.4, 0.4, 0.3]} color="#c9a45c" />
        <M name="wreath-decorated" at={[0, 5.5, 0.5]} scale={6} />
        <M name="sled-long" at={[-4, 0, 3]} />
      </group>

      <group position={[-8.5, FLOOR, 15.5]} rotation-y={2.64}>
        <B at={[0, 1.1, 0]} size={[7, 1.4, 3]} color="#35507a" />
        <B at={[0, 2.8, -1.2]} size={[7, 2.6, 0.8]} color="#3f5d8c" />
        {[-3.4, 3.4].map((x) => (
          <B key={x} at={[x, 1.6, 0]} size={[0.8, 2.2, 3]} color="#2a4064" />
        ))}
        <B at={[-2, 2.3, -0.4]} size={[1.5, 1.2, 0.5]} color="#c9a45c" />
        <B at={[2, 2.3, -0.4]} size={[1.5, 1.2, 0.5]} color="#9d2f2a" />
      </group>

      <group position={[7, FLOOR, 17.5]} rotation-y={Math.PI + 0.38}>
        <B at={[0, 4, 0]} size={[2, 8, 1.2]} color="#4a2c1a" />
        <B at={[0, 8.6, 0]} size={[2.6, 1.4, 1.5]} color="#3f2417" />
        <mesh position={[0, 6.5, 0.65]}>
          <circleGeometry args={[0.75, 32]} />
          <meshStandardMaterial color="#f4ead5" />
        </mesh>
        <B at={[0, 6.75, 0.68]} size={[0.08, 0.5, 0.02]} color="#222" />
        <B at={[0.18, 6.5, 0.68]} size={[0.4, 0.08, 0.02]} color="#222" />
      </group>

      <group position={[11.5, FLOOR, 13]}>
        <B at={[0, 2, 0]} size={[4, 0.3, 2.5]} color="#5a3420" />
        <B at={[0, 1, 0]} size={[0.5, 2, 0.5]} color="#3f2417" />
        <M name="gingerbread-man" at={[-1, 2.15, 0]} scale={3} />
        <M name="gingerbread-woman" at={[1, 2.15, 0]} scale={3} />
      </group>

      <pointLight
        position={[0, 5, 13]}
        color="#ffb866"
        intensity={80}
        distance={22}
      />
    </>
  );
}
