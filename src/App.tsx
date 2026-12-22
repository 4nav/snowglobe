import Scene from "./scene/Scene";
import { useStore } from "./store";

export default function App() {
  const shake = useStore((s) => s.shake);
  return (
    <>
      <Scene />
      <button className="shake" onClick={shake}>
        Shake
      </button>
    </>
  );
}
