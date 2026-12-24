import { CENTRE, points, SIZE } from "../../utils/scoring";

export default function WordBoard({ board, onTap }) {
  return (
    <div className="word-board" style={{ "--size": SIZE }}>
      {board.map((tile, i) => (
        <button
          type="button"
          key={i}
          className={tile ? "filled" : ""}
          onClick={() => onTap(i)}
          aria-label={`Row ${Math.floor(i / SIZE) + 1}, column ${
            (i % SIZE) + 1
          }: ${tile?.letter ?? "empty"}`}
        >
          {tile ? (
            <>
              {tile.letter}
              <small>{points[tile.letter]}</small>
            </>
          ) : (
            i === CENTRE && "★"
          )}
        </button>
      ))}
    </div>
  );
}
