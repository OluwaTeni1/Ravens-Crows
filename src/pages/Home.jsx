import Hero from "../components/home/Hero";
import AboutTile from "../components/home/AboutTile";
import GameTile from "../components/home/GameTile";
import MomentsArches from "../components/home/MomentsArches";

export default function Home() {
  return (
    <div className="board">
      <Hero />
      <GameTile
        title="Maths Chess"
        text="Solve a sum to win a piece."
        piece={"♞\uFE0E"}
        color="orange"
      />
      <GameTile
        title="Word Tiles"
        text="Build words and learn their meanings."
        piece="Aa"
        color="sky"
      />
      <AboutTile />
      <MomentsArches />
    </div>
  );
}
