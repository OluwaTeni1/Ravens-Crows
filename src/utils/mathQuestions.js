const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const makers = {
  easy: [
    () => {
      const a = rand(5, 40),
        b = rand(5, 40);
      return [`${a} + ${b}`, a + b];
    },
    () => {
      const a = rand(20, 60),
        b = rand(1, 19);
      return [`${a} − ${b}`, a - b];
    },
  ],
  medium: [
    () => {
      const a = rand(3, 12),
        b = rand(3, 12);
      return [`${a} × ${b}`, a * b];
    },
    () => {
      const a = rand(3, 12),
        b = rand(3, 12);
      return [`${a * b} ÷ ${a}`, b];
    },
  ],
  hard: [
    () => {
      const p = [10, 20, 25, 50][rand(0, 3)],
        n = rand(2, 20) * 20;
      return [`${p}% of ${n}`, (p * n) / 100];
    },
    () => {
      const x = rand(2, 12),
        a = rand(2, 9),
        b = rand(1, 20);
      return [`x, if ${a}x + ${b} = ${a * x + b}`, x];
    },
    () => {
      const a = rand(4, 15),
        b = rand(2, 9);
      return [`${a}² − ${b}`, a * a - b];
    },
  ],
};

export function makeQuestion(level) {
  const list = makers[level];
  const [text, answer] = list[rand(0, list.length - 1)]();

  const options = new Set([answer]);
  while (options.size < 3) {
    const wrong = answer + rand(-6, 6);
    if (wrong >= 0) options.add(wrong);
  }

  return { text, answer, options: [...options].sort((a, b) => a - b) };
}
