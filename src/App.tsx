import Scene from "./scene/Scene";
import { useStore } from "./store";
import Palette from "./Palette";

export default function App() {
  const shake = useStore((s) => s.shake);
  const setTime = useStore((s) => s.setTime);
  const setWeather = useStore((s) => s.setWeather);
  const wind = useStore((s) => s.wind);
  const setWind = useStore((s) => s.setWind);
  return (
    <>
      <Scene />
      <Palette />
      <div className="times">
        {(["morning", "sunset", "night"] as const).map((t) => (
          <button key={t} onClick={() => setTime(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="weather">
        {(["clear", "snow", "blizzard"] as const).map((w) => (
          <button key={w} onClick={() => setWeather(w)}>
            {w}
          </button>
        ))}
        <label>
          wind{" "}
          <input
            type="range"
            min={-1.5}
            max={1.5}
            step={0.1}
            value={wind}
            onChange={(e) => setWind(Number(e.target.value))}
          />
        </label>
      </div>
      <button className="shake" onClick={shake}>
        Shake
      </button>
    </>
  );
}
