import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Every move teaches you something.</h1>
        <p>Learn maths through chess and English through word games.</p>
        <Button to="/play">Play a game</Button>
      </div>
    </section>
  );
}
