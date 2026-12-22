import Model from "./Model";
import Cabin from "./Cabin";

export default function Village() {
  return (
    <>
      <Cabin />

      <Model name="tree-snow-a" position={[-1.3, 0.4]} />
      <Model name="tree-snow-b" position={[1.2, -0.8]} />
      <Model name="tree-decorated-snow" position={[1.4, 0.7]} />

      <Model name="snowman-hat" position={[-0.7, 1.1]} scale={0.6} />
      <Model name="lantern" position={[0.6, 0.8]} scale={0.7} />
      <Model name="bench" position={[-1.2, -0.8]} scale={0.7} />
      <Model name="present-a-cube" position={[0.9, 1.2]} scale={0.5} />
    </>
  );
}
