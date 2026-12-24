import Button from "../ui/Button";

export default function LevelPicker({ level, onChange }) {
  return (
    <div className="choices">
      {["easy", "medium", "hard"].map((l) => (
        <Button
          key={l}
          variant={l === level ? "primary" : "light"}
          aria-pressed={l === level}
          onClick={() => onChange(l)}
        >
          {l[0].toUpperCase() + l.slice(1)}
        </Button>
      ))}
    </div>
  );
}
