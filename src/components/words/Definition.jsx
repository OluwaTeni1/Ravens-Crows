import { useEffect, useState } from "react";

export default function Definition({ word }) {
  const [meaning, setMeaning] = useState("Looking it up...");

  useEffect(() => {
    fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`
    )
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setMeaning(data[0].meanings[0].definitions[0].definition))
      .catch(() => setMeaning("No meaning available right now."));
  }, [word]);

  return (
    <p>
      <strong>{word}:</strong> {meaning}
    </p>
  );
}
