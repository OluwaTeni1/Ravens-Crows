export default function ScorePanel({ score, cpuScore, message, over }) {
  return (
    <div>
      <h2>
        You {score} : {cpuScore} Computer
      </h2>
      <p role="status">{over ? "Game over." : message}</p>
    </div>
  );
}
