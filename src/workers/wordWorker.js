import { bestWordMove } from "../utils/wordAI";

self.onmessage = ({ data }) => {
  self.postMessage(
    bestWordMove(data.board, data.rack, data.dictionary, data.level)
  );
};
