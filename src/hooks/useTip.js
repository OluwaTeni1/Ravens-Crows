import { useEffect, useState } from "react";
import useLocalStorage from "./useLocalStorage";

const HOUR = 60 * 60 * 1000;

export default function useTip(key, tips) {
  const [saved, setSaved] = useLocalStorage(key, null);

  const [index] = useState(() => {
    if (saved && Date.now() - saved.time < HOUR) return saved.index;
    let next = Math.floor(Math.random() * tips.length);
    if (next === saved?.index) next = (next + 1) % tips.length;
    return next;
  });

  useEffect(() => {
    setSaved({ index, time: Date.now() });
  }, [index]);

  return tips[index];
}
