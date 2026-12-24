import { Chess } from "chess.js";

const values = { p: 100, n: 300, b: 300, r: 500, q: 900, k: 0 };
const depths = { easy: 1, medium: 2, hard: 3 };
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// score from the point of view of the side about to move
function evaluate(game) {
  let score = 0;
  game.board().forEach((row, r) =>
    row.forEach((p, c) => {
      if (!p) return;
      const centre =
        p.type === "k" ? 0 : 14 - 2 * (Math.abs(3.5 - r) + Math.abs(3.5 - c));
      score += (values[p.type] + centre) * (p.color === game.turn() ? 1 : -1);
    })
  );
  return score;
}

function search(game, depth, alpha, beta) {
  if (game.isCheckmate()) return -100000 - depth;
  if (game.isDraw()) return 0;
  if (depth === 0) return evaluate(game);

  for (const m of game.moves({ verbose: true })) {
    game.move(m);
    const score = -search(game, depth - 1, -beta, -alpha);
    game.undo();
    if (score >= beta) return beta;
    alpha = Math.max(alpha, score);
  }
  return alpha;
}

export function bestMove(fen, level) {
  const game = new Chess(fen);
  const moves = game.moves({ verbose: true }).sort(() => Math.random() - 0.5);

  // Easy plays a random move most of the time
  let best = pick(moves);
  if (level === "easy" && Math.random() < 0.7) return best;

  let bestScore = -Infinity;
  for (const m of moves) {
    game.move(m);
    const score = -search(game, depths[level] - 1, -Infinity, -bestScore);
    game.undo();
    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  }
  return best;
}
