import { useRef, useState } from "react";
import { Chess } from "chess.js";

export default function useChessGame() {
  const gameRef = useRef(new Chess());
  const [fen, setFen] = useState(() => gameRef.current.fen());

  function move(details) {
    try {
      gameRef.current.move(details);
      setFen(gameRef.current.fen());
      return true;
    } catch {
      return false; // illegal move
    }
  }

  function reset() {
    gameRef.current.reset();
    setFen(gameRef.current.fen());
  }
  function skipTurn() {
    const parts = gameRef.current.fen().split(" ");
    parts[1] = "b";
    parts[3] = "-";
    gameRef.current.load(parts.join(" "));
    setFen(gameRef.current.fen());
  }

  return { game: gameRef.current, fen, move, reset, skipTurn };
}
