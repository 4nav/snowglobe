import { useStore } from "../store";

const R = 3;
const FLOOR = -1.5;
const FLOOR_R = Math.sqrt(R * R - FLOOR * FLOOR);

export default function Globe() {
  return (
    <group>
      <mesh
        position-y={FLOOR + 0.01}
        rotation-x={-Math.PI / 2}
        onClick={(e) => {
          if (e.delta > 5) return;
          const { selectedId, selectedType, moveSelected, addObject } =
            useStore.getState();
          if (selectedId) moveSelected(e.point.x, e.point.z);
          else if (selectedType) addObject(selectedType, e.point.x, e.point.z);
        }}
      >
        <circleGeometry args={[FLOOR_R, 64]} />
        <meshStandardMaterial color="#eef2ff" />
      </mesh>

      <mesh position-y={FLOOR - 0.55}>
        <cylinderGeometry args={[FLOOR_R + 0.15, FLOOR_R + 0.5, 1.1, 64]} />
        <meshStandardMaterial color="#6b3f24" roughness={0.7} />
      </mesh>

      <mesh>
        <sphereGeometry
          args={[R, 64, 48, 0, Math.PI * 2, 0, Math.acos(FLOOR / R)]}
        />
        <meshStandardMaterial
          color="#bcd4ff"
          transparent
          opacity={0.15}
          roughness={0.05}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
