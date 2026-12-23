import Scene from "./scene/Scene";
import { useStore } from "./store";
import Palette from "./Palette";

export default function App() {
  const shake = useStore((s) => s.shake);
  const setTime = useStore((s) => s.setTime);
  return (
    <>
      <Scene />
      <Palette />
      <div className="times">
        {(["morning", "afternoon", "sunset", "night"] as const).map((t) => (
          <button key={t} onClick={() => setTime(t)}>
            {t}
          </button>
        ))}
      </div>
      <button className="shake" onClick={shake}>
        Shake
      </button>
    </>
  );
}
