import { useEffect, useState } from "react";
import { evaluateMove, makeBag, SIZE } from "../utils/scoring";

function start() {
  const bag = makeBag();
  return {
    rack: bag.slice(0, 7),
    cpu: bag.slice(7, 14),
    bag: bag.slice(14),
    board: Array(SIZE * SIZE).fill(null),
    turn: "player",
    selected: null,
    score: 0,
    cpuScore: 0,
    passes: 0,
    words: [],
    message: "Your turn.",
  };
}

// lock a move onto the board and refill that player's rack
function commit(s, board, who, rack, result) {
  const need = 7 - rack.length;
  const key = who === "rack" ? "score" : "cpuScore";
  return {
    ...s,
    board: board.map((t) => t && { ...t, locked: true }),
    [who]: [...rack, ...s.bag.slice(0, need)],
    bag: s.bag.slice(need),
    [key]: s[key] + result.score,
    words: result.words,
    passes: 0,
    selected: null,
    turn: who === "rack" ? "computer" : "player",
    message: `${who === "rack" ? "You" : "Computer"} scored ${result.score}.`,
  };
}

export default function useWordGame(dictionary, level) {
  const [state, setState] = useState(start);
  const over =
    state.passes >= 4 ||
    (!state.bag.length && (!state.rack.length || !state.cpu.length));

  useEffect(() => {
    if (state.turn !== "computer" || over || !dictionary) return;
    const worker = new Worker(
      new URL("../workers/wordWorker.js", import.meta.url),
      { type: "module" }
    );

    worker.onmessage = ({ data }) =>
      setState((s) => {
        if (!data)
          return {
            ...s,
            turn: "player",
            passes: s.passes + 1,
            message: "Computer passed.",
          };
        const board = [...s.board];
        data.tiles.forEach(({ index, tile }) => (board[index] = tile));
        const used = data.tiles.map((t) => t.tile.id);
        return commit(
          s,
          board,
          "cpu",
          s.cpu.filter((t) => !used.includes(t.id)),
          data
        );
      });
    worker.postMessage({
      board: state.board,
      rack: state.cpu,
      dictionary,
      level,
    });

    return () => worker.terminate();
  }, [state.turn, dictionary]);

  const locked = state.turn !== "player" || over;
  const select = (id) => setState((s) => ({ ...s, selected: id }));
  const reset = () => setState(start());

  function tapSquare(index) {
    if (locked) return;
    setState((s) => {
      const board = [...s.board];
      const placed = board[index];
      if (placed?.locked) return s;
      if (placed) {
        board[index] = null;
        return { ...s, board, rack: [...s.rack, placed] };
      }
      const tile = s.rack.find((t) => t.id === s.selected);
      if (!tile) return s;
      board[index] = tile;
      return {
        ...s,
        board,
        rack: s.rack.filter((t) => t !== tile),
        selected: null,
      };
    });
  }

  function play() {
    if (locked) return;
    const result = evaluateMove(state.board, dictionary);
    if (result.error) return setState({ ...state, message: result.error });
    setState(commit(state, state.board, "rack", state.rack, result));
  }

  function pass() {
    if (locked) return;
    const back = state.board.filter((t) => t && !t.locked);
    setState({
      ...state,
      board: state.board.map((t) => (t?.locked ? t : null)),
      rack: [...state.rack, ...back],
      turn: "computer",
      passes: state.passes + 1,
      message: "Computer is thinking...",
    });
  }

  return { ...state, over, select, tapSquare, play, pass, reset };
}
