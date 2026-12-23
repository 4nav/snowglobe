import { useStore } from "./store";

const ITEMS = [
  { type: "tree-snow-a", label: "Pine" },
  { type: "tree-decorated-snow", label: "Christmas tree" },
  { type: "snowman-hat", label: "Snowman" },
  { type: "lantern", label: "Lantern" },
  { type: "present-a-cube", label: "Present" },
  { type: "bench", label: "Bench" },
];

export default function Palette() {
  const selected = useStore((s) => s.selectedType);
  const select = useStore((s) => s.setSelectedType);
  const reset = useStore((s) => s.reset);
  return (
    <div className="palette">
      {ITEMS.map((i) => (
        <button
          key={i.type}
          className={selected === i.type ? "on" : ""}
          onClick={() => select(selected === i.type ? null : i.type)}
        >
          {i.label}
        </button>
      ))}
      <button onClick={reset}>Reset</button>
    </div>
  );
}
