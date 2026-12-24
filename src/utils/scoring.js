export const SIZE = 11;
export const CENTRE = Math.floor((SIZE * SIZE) / 2);

export const points = {
  A: 1,
  B: 3,
  C: 3,
  D: 2,
  E: 1,
  F: 4,
  G: 2,
  H: 3,
  I: 1,
  J: 7,
  K: 5,
  L: 1,
  M: 3,
  N: 1,
  O: 1,
  P: 3,
  Q: 9,
  R: 1,
  S: 1,
  T: 1,
  U: 2,
  V: 5,
  W: 4,
  X: 8,
  Y: 4,
  Z: 9,
};

// how many of each letter go into the bag
const counts = {
  A: 8,
  B: 2,
  C: 3,
  D: 4,
  E: 11,
  F: 2,
  G: 3,
  H: 2,
  I: 8,
  J: 1,
  K: 1,
  L: 4,
  M: 2,
  N: 6,
  O: 7,
  P: 2,
  Q: 1,
  R: 6,
  S: 5,
  T: 6,
  U: 4,
  V: 1,
  W: 2,
  X: 1,
  Y: 2,
  Z: 1,
};

export function makeBag() {
  const letters = Object.entries(counts).flatMap(([l, n]) => Array(n).fill(l));
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  return letters.map((letter, id) => ({ id, letter }));
}

export function evaluateMove(board, dictionary) {
  const placed = board.flatMap((t, i) => (t && !t.locked ? [i] : []));
  if (!placed.length) return { error: "Place some tiles first." };

  const row = (i) => Math.floor(i / SIZE);
  const col = (i) => i % SIZE;
  const inRow = placed.every((i) => row(i) === row(placed[0]));
  const inCol = placed.every((i) => col(i) === col(placed[0]));
  if (!inRow && !inCol) return { error: "Use one row or one column." };

  for (let i = placed[0]; i <= placed.at(-1); i += inRow ? 1 : SIZE) {
    if (!board[i]) return { error: "Don't leave gaps." };
  }

  const beside = (i) =>
    [
      col(i) > 0 && i - 1,
      col(i) < SIZE - 1 && i + 1,
      row(i) > 0 && i - SIZE,
      row(i) < SIZE - 1 && i + SIZE,
    ].filter((n) => n !== false);

  const first = !board.some((t) => t?.locked);
  if (first && !placed.includes(CENTRE)) return { error: "Start on the star." };
  if (!first && !placed.some((i) => beside(i).some((n) => board[n]?.locked))) {
    return { error: "Connect to a word on the board." };
  }

  const found = new Map();
  for (const index of placed) {
    for (const step of [1, SIZE]) {
      const atStart = (i) => (step === 1 ? col(i) === 0 : row(i) === 0);
      const atEnd = (i) =>
        step === 1 ? col(i) === SIZE - 1 : row(i) === SIZE - 1;
      let i = index;
      while (!atStart(i) && board[i - step]) i -= step;
      const key = `${i}-${step}`;
      let word = board[i].letter;
      while (!atEnd(i) && board[i + step]) word += board[(i += step)].letter;
      if (word.length > 1) found.set(key, word);
    }
  }

  const words = [...found.values()];
  if (!words.length) return { error: "Make a word of two or more letters." };
  const bad = words.find((w) => !dictionary.has(w));
  if (bad) return { error: `${bad} is not in the word list.` };

  const score = words
    .join("")
    .split("")
    .reduce((sum, l) => sum + points[l], 0);
  return { words, score };
}