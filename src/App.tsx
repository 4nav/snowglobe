import Scene from "./scene/Scene";
import { useStore, shared } from "./store";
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
  const time = useStore((s) => s.time);
  const setTime = useStore((s) => s.setTime);
  const weather = useStore((s) => s.weather);
  const setWeather = useStore((s) => s.setWeather);
  const wind = useStore((s) => s.wind);
  const setWind = useStore((s) => s.setWind);
  const walking = useStore((s) => s.walking);
  return (
    <>
      <Scene />
      <h1>Snowglobe</h1>
      {!walking && !shared && <Palette />}
      <Hint />
      <div className="plank">
        <div>
          {(["morning", "sunset", "night"] as const).map((t) => (
            <button
              key={t}
              className={time === t ? "on" : ""}
              onClick={() => setTime(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div>
          {(["clear", "snow", "blizzard"] as const).map((w) => (
            <button
              key={w}
              className={weather === w ? "on" : ""}
              onClick={() => setWeather(w)}
            >
              {w}
            </button>
          ))}
        </div>
        <label>
          wind
          <input
            type="range"
            min={-1.5}
            max={1.5}
            step={0.1}
            value={wind}
            onChange={(e) => setWind(Number(e.target.value))}
          />
        </label>
        <button onClick={ss}>Save photo</button>
        <button className="shake" onClick={shake}>
          Shake!
        </button>
      </div>
    </>
  );
}
