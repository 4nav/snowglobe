import Scene from "./scene/Scene";
import { useStore } from "./store";
import Palette from "./Palette";
import Hint from "./Hint";

function ss() {
  const scene = document.querySelector("canvas")!;
  const out = document.createElement("canvas");
  out.width = scene.width;
  out.height = scene.height;

  const ctx = out.getContext("2d")!;
  ctx.fillStyle = document.body.style.background || "#171c2b";
  ctx.fillRect(0, 0, out.width, out.height);
  ctx.drawImage(scene, 0, 0);

  const link = document.createElement("a");
  link.download = "snowglobe.png";
  link.href = out.toDataURL();
  link.click();
}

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
      <Hint />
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
        <button onClick={ss}>save photo</button>
      </div>
      <button className="shake" onClick={shake}>
        Shake
      </button>
    </>
  );
}
