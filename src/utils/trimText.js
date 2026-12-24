// cuts at the full stop nearest to the limit
export function trimText(text, limit = 160) {
  if (text.length <= limit) return text;
  const stops = [...text.matchAll(/\.(?=\s|$)/g)].map((m) => m.index + 1);
  if (!stops.length) return text;
  const nearest = stops.reduce((a, b) =>
    Math.abs(b - limit) < Math.abs(a - limit) ? b : a
  );
  return text.slice(0, nearest);
}
