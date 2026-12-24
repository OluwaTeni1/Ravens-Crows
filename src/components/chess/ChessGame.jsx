import { useState } from "react";
import { Chessboard } from "react-chessboard";
import useChessGame from "../../hooks/useChessGame";
import useComputerMove from "../../hooks/useComputerMove";
import useLocalStorage from "../../hooks/useLocalStorage";
import useMathChallenge from "../../hooks/useMathChallenge";
import GameStatus from "./GameStatus";
import LevelPicker from "./LevelPicker";
import MathChallenge from "./MathChallenge";
import Button from "../ui/Button";

export default function ChessGame() {
  const { game, fen, move, reset, skipTurn } = useChessGame();
  const [level, setLevel] = useLocalStorage("chess-level", "easy");
  const { pending, ask, clear } = useMathChallenge(level);
  const [message, setMessage] = useState("");
  useComputerMove(game, fen, move, level);

  function onPieceDrop({ sourceSquare, targetSquare }) {
    if (game.turn() !== "w") return false;
    const legal = game
      .moves({ square: sourceSquare, verbose: true })
      .find((m) => m.to === targetSquare);
    if (!legal) return false;

    setMessage("");
    const details = { from: sourceSquare, to: targetSquare, promotion: "q" };
    if (legal.captured && !game.isCheck()) {
      ask(details);
      return false;
    }
    return move(details);
  }

  function onAnswer(n) {
    if (n === pending.question.answer) {
      move(pending.move);
      setMessage("Correct! The piece is yours.");
    } else {
      skipTurn();
      setMessage(`Not quite. The answer was ${pending.question.answer}.`);
    }
    clear();
  }

  function newGame() {
    reset();
    setMessage("");
  }

  return (
    <div className="chess">
      <LevelPicker level={level} onChange={setLevel} />
      <GameStatus game={game} />
      <p role="status">{message}</p>
      <Chessboard
        options={{
          position: fen,
          onPieceDrop,
          darkSquareStyle: { backgroundColor: "#1F2F6B" },
          lightSquareStyle: { backgroundColor: "#C0D4F2" },
        }}
      />
      <Button onClick={newGame}>New game</Button>
      <MathChallenge pending={pending} onAnswer={onAnswer} onClose={clear} />
    </div>
  );
}
