import Tile from "../ui/Tile";
import Button from "../ui/Button";

export default function GameTile({ title, text, piece, color }) {
  return (
    <Tile color={color} className="span-3">
      <span className="game-piece" aria-hidden="true">
        {piece}
      </span>
      <h2>{title}</h2>
      <p>{text}</p>
      <Button to="/play" variant="light">
        Play
      </Button>
    </Tile>
  );
}
