import { bestMove } from "../utils/chessAI";

self.onmessage = ({ data }) => {
  const { from, to, promotion } = bestMove(data.fen, data.level);
  self.postMessage({ from, to, promotion });
};
