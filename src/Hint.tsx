import { useStore } from "./store";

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

  return (
    <div className="hint">
      {walking ? (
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
          <button onClick={() => setWalking(true)}>Go in(G)</button>
        </>
      )}
    </div>
  );
}
