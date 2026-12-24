import { useEffect } from "react";

export default function useComputerMove(game, fen, move, level) {
  useEffect(() => {
    if (game.turn() !== "b" || game.isGameOver()) return;

    const worker = new Worker(
      new URL("../workers/chessWorker.js", import.meta.url),
      {
        type: "module",
      }
    );
    worker.onmessage = ({ data }) => move(data);
    const timer = setTimeout(() => worker.postMessage({ fen, level }), 400);

    return () => {
      clearTimeout(timer);
      worker.terminate();
    };
  }, [fen, level]);
}
