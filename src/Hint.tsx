import { useStore } from "./store";
import { STARS, useGame } from "./game";

export default function Hint() {
  const {
    selectedId,
    selectedType,
    select,
    setSelectedType,
    tweakSelected,
    deleteSelected,
    walking,
    setWalking,
  } = useStore();

  const { on, got, riding, start, quit } = useGame();
  const trapped = on && got.length < STARS;

  return (
    <div className="hint">
      {walking && on ? (
        <>
          <span>
            {trapped
              ? `Trapped! Stars ${got.length}/${STARS}. ${riding ? "E to hop off" : "E near the train to ride"}`
              : "All 5 stars. You're free!"}
          </span>
          <button
            onClick={() => {
              quit();
              if (!trapped) setWalking(false);
            }}
          >
            {trapped ? "Give up" : "Grow back"}
          </button>
        </>
      ) : walking ? (
        <>
          <span>WASD to walk, drag to look, Space to jump</span>
          <button onClick={() => setWalking(false)}>Grow back (G)</button>
        </>
      ) : selectedId ? (
        <>
          <span>Click an object to move it around</span>
          <button onClick={() => tweakSelected(Math.PI / 8, 0)}>
            Rotate (R)
          </button>
          <button onClick={() => tweakSelected(0, 0.1)}>Scale (+)</button>
          <button onClick={() => tweakSelected(0, -0.1)}>Scale (-)</button>
          <button onClick={deleteSelected}>Delete</button>
          <button onClick={() => select(null)}>Done (Esc)</button>
        </>
      ) : selectedType ? (
        <>
          <span>Click the snow or a roof to place</span>
          <button onClick={() => setSelectedType(null)}>Done</button>
        </>
      ) : (
        <>
          <span>
            Drag to look around. Click an object to edit it, or pick one on the
            left to place
          </span>
          <button onClick={start}>Get trapped</button>
          <button onClick={() => setWalking(true)}>Go in(G)</button>
        </>
      )}
    </div>
  );
}
