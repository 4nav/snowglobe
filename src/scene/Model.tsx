import { Clone, useGLTF } from "@react-three/drei";

type Props = {
  name: string;
  position: [number, number];
  scale?: number;
};

export default function Model({ name, position: [x, z], scale = 1 }: Props) {
  const { scene } = useGLTF(`/models/${name}.glb`);
  return <Clone object={scene} position={[x, -1.5, z]} scale={scale} />;
}
