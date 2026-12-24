export default function GameStatus({ game }) {
  let text = game.turn() === "w" ? "Your move." : "Computer is thinking...";
  if (game.isCheck()) text = `Check! ${text}`;
  if (game.isDraw()) text = "It's a draw.";
  if (game.isCheckmate()) {
    text =
      game.turn() === "w"
        ? "Checkmate. The computer wins."
        : "Checkmate. You win!";
  }

  return <h2 role="status">{text}</h2>;
}
