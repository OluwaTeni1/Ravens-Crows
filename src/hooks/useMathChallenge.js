import { useState } from "react";
import { makeQuestion } from "../utils/mathQuestions";

export default function useMathChallenge(level) {
  const [pending, setPending] = useState(null);

  const ask = (move) => setPending({ move, question: makeQuestion(level) });
  const clear = () => setPending(null);

  return { pending, ask, clear };
}
