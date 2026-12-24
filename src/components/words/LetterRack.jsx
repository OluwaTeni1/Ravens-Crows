import { points } from "../../utils/scoring";

export default function LetterRack({ rack, selected, onSelect }) {
  return (
    <div className="rack">
      {rack.map((t) => (
        <button
          type="button"
          key={t.id}
          className={t.id === selected ? "picked" : ""}
          aria-pressed={t.id === selected}
          onClick={() => onSelect(t.id)}
        >
          {t.letter}
          <small>{points[t.letter]}</small>
        </button>
      ))}
    </div>
  );
}
