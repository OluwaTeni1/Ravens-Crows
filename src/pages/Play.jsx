import Tile from "../components/ui/Tile";
import Button from "../components/ui/Button";

export default function Play() {
  return (
    <div className="page">
      <h1>Choose your game</h1>
      <Tile color="orange">
        <h2>Maths Chess</h2>
        <p>Play against the computer. No account needed.</p>
        <Button to="/play/chess" variant="light">
          Play chess
        </Button>
      </Tile>
      <Tile color="sky">
        <h2>Word Tiles</h2>
        <p>Build words from your letters.</p>
        <Button to="/play/words" variant="light">
          Play Word Tiles
        </Button>
      </Tile>
    </div>
  );
}
