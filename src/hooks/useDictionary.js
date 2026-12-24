import { useEffect, useState } from "react";
import { blockedWords } from "../data/blockedWords";

export default function useDictionary() {
  const [words, setWords] = useState(null);

  useEffect(() => {
    fetch("/words.txt")
      .then((res) => (res.ok ? res.text() : Promise.reject()))
      .then((text) => {
        const set = new Set(text.toUpperCase().split(/\r?\n/));
        blockedWords.forEach((w) => set.delete(w));
        setWords(set);
      })
      .catch(() => setWords(new Set()));
  }, []);

  return words;
}
