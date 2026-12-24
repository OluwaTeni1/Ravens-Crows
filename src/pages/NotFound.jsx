import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="page">
      <h1>That square is empty.</h1>
      <p>We couldn't find this page.</p>
      <div>
        <Button to="/">Back to Home</Button>
      </div>
    </div>
  );
}
