import Modal from "../ui/Modal";
import Button from "../ui/Button";

export default function MathChallenge({ pending, onAnswer, onClose }) {
  return (
    <Modal open={!!pending} onClose={onClose} title="Win the piece">
      {pending && (
        <>
          <p>Solve: {pending.question.text}</p>
          <div className="choices">
            {pending.question.options.map((n) => (
              <Button key={n} variant="light" onClick={() => onAnswer(n)}>
                {n}
              </Button>
            ))}
          </div>
        </>
      )}
    </Modal>
  );
}
