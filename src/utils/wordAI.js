import { CENTRE, evaluateMove, SIZE } from "./scoring";

const levels = { easy: [3, 0.3], medium: [5, 0.7], hard: [9, 1] }; // [longest word, strength]

export function bestWordMove(board, rack, dictionary, level) {
  const [max, strength] = levels[level];
  const words = [...dictionary].filter((w) => w.length > 1 && w.length <= max);
  const first = !board.some(Boolean);
  const moves = [];
  const lines = [];

  for (let n = 0; n < SIZE; n++) {
    lines.push([...Array(SIZE)].map((_, i) => n * SIZE + i));
    lines.push([...Array(SIZE)].map((_, i) => i * SIZE + n));
  }

  const near = (i) =>
    board[i] ||
    board[i - SIZE] ||
    board[i + SIZE] ||
    (i % SIZE > 0 && board[i - 1]) ||
    (i % SIZE < SIZE - 1 && board[i + 1]);

  for (const line of lines) {
    if (first ? !line.includes(CENTRE) : !line.some(near)) continue;

    const supply = {};
    rack.forEach((t) => (supply[t.letter] = (supply[t.letter] || 0) + 1));
    line.forEach((i) => {
      const l = board[i]?.letter;
      if (l) supply[l] = (supply[l] || 0) + 1;
    });

    const possible = words.filter((w) => {
      const left = { ...supply };
      for (const l of w) if (!left[l]--) return false;
      return true;
    });

    for (const word of possible) {
      for (let s = 0; s + word.length <= SIZE; s++) {
        if (board[line[s - 1]] || board[line[s + word.length]]) continue;
        const spare = [...rack];
        const tiles = [];
        let fits = true;

        for (let k = 0; k < word.length && fits; k++) {
          const i = line[s + k];
          if (board[i]) fits = board[i].letter === word[k];
          else {
            const at = spare.findIndex((t) => t.letter === word[k]);
            if (at < 0) fits = false;
            else tiles.push({ index: i, tile: spare.splice(at, 1)[0] });
          }
        }
        if (!fits || !tiles.length) continue;

        const trial = [...board];
        tiles.forEach(({ index, tile }) => (trial[index] = tile));
        const result = evaluateMove(trial, dictionary);
        if (!result.error) moves.push({ tiles, ...result });
      }
    }
  }

  moves.sort((a, b) => a.score - b.score);
  return moves[Math.floor((moves.length - 1) * strength)] ?? null;
}
