import ChessGame from "../components/chess/ChessGame";
import GameGuide from "../components/ui/GameGuide";
import BackButton from "../components/ui/BackButton";

export default function ChessPage() {
  return (
    <div className="page">
      <BackButton />
      <h1>Maths Chess</h1>
      <GameGuide game="chess" />
      <ChessGame />
    </div>
  );
}
