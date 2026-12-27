import { useStore, shared } from "./store";
import { STARS, useGame } from "./game";
import { toLink } from "./scene/share";
import { useState } from "react";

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

  const { on, got, riding, escaping, breaking, won, start, quit } = useGame();
  const trapped = on && got.length < STARS;
  const seconds = useGame((s) => s.seconds);
  const [copied, setCopied] = useState(false);

  const share = () => {
    const link = toLink(useStore.getState().objects);

    navigator.clipboard.writeText(link).then(
      () => setCopied(true),
      () => window.prompt("Copy this link", link),
    );
  };

  return (
    <div className="hint">
      {walking && on ? (
        <>
          <span>
            {won
              ? `You escaped in ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
              : escaping
                ? "Get to the fireplace. Don't get flattened."
                : trapped
                  ? `Stars ${got.length}/${STARS}. ${riding ? "E to hop off" : "E near the train to ride it."}`
                  : "All 5 stars. The glass is cracking..."}
          </span>

          {!trapped && !escaping && !breaking && (
            <button onClick={() => useGame.setState({ escaping: true })}>
              Escape!
            </button>
          )}
          <button
            onClick={() => {
              quit();
              if (!trapped) setWalking(false);
            }}
          >
            {trapped ? "Give up" : "Grow back"}
          </button>
        </>
      ) : shared && !walking ? (
        <>
          <span>A friend trapped you in their village</span>
          <button onClick={start}>Start</button>
          <button onClick={() => location.assign(location.pathname)}>
            Build your own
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
          <button onClick={share}>
            {copied ? "Link copied!" : "Trap a friend"}
          </button>
          <button onClick={() => setWalking(true)}>Go in(G)</button>
        </>
      )}
    </div>
  );
}
