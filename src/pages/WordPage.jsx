import useWordGame from "../hooks/useWordGame";
import useDictionary from "../hooks/useDictionary";
import WordBoard from "../components/words/WordBoard";
import LetterRack from "../components/words/LetterRack";
import ScorePanel from "../components/words/ScorePanel";
import Definition from "../components/words/Definition";
import Button from "../components/ui/Button";
import useLocalStorage from "../hooks/useLocalStorage";
import LevelPicker from "../components/chess/LevelPicker";
import GameGuide from "../components/ui/GameGuide";
import BackButton from "../components/ui/BackButton";

export default function WordPage() {
  const dictionary = useDictionary();
  const [level, setLevel] = useLocalStorage("word-level", "easy");
  const game = useWordGame(dictionary, level);

  return (
    <div className="page">
      <BackButton />
      <h1>Word Tiles</h1>
      <GameGuide game="words" />
      <div className="words">
        <LevelPicker level={level} onChange={setLevel} />
        <ScorePanel
          score={game.score}
          cpuScore={game.cpuScore}
          message={game.message}
          over={game.over}
        />
        <WordBoard board={game.board} onTap={game.tapSquare} />
        <LetterRack
          rack={game.rack}
          selected={game.selected}
          onSelect={game.select}
        />
        <div className="choices">
          <Button disabled={!dictionary?.size} onClick={game.play}>
            Play word
          </Button>
          <Button variant="light" onClick={game.pass}>
            Pass
          </Button>
          <Button variant="light" onClick={game.reset}>
            New game
          </Button>
        </div>
        {game.words.map((w) => (
          <Definition key={w} word={w} />
        ))}
      </div>
    </div>
  );
}
