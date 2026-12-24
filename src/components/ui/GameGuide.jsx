import Tile from "./Tile";
import useTip from "../../hooks/useTip";
import { chessTips, wordTips } from "../../data/tips";
import { howToPlay } from "../../data/howToPlay";

export default function GameGuide({ game }) {
  const tip = useTip(`${game}-tip`, game === "chess" ? chessTips : wordTips);

  return (
    <div className="guide">
      <Tile color="orange">
        <h2>Tip</h2>
        <p>{tip}</p>
      </Tile>
      <Tile color="white">
        <h2>How to play</h2>
        <ul>
          {howToPlay[game].map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </Tile>
    </div>
  );
}
