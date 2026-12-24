import Button from "./Button";

export default function BackButton({ to = "/play", label = "Back to games" }) {
  return (
    <div>
      <Button to={to} variant="light">
        ← {label}
      </Button>
    </div>
  );
}
