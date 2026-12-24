import { useState } from "react";
import Tile from "../ui/Tile";
import Button from "../ui/Button";
import FormField from "../ui/FormField";
import useFormSubmit from "../../hooks/useFormSubmit";
import { amounts, items } from "../../data/donate";

export default function DonatePanel() {
  const [amount, setAmount] = useState(amounts[0]);
  const { status, submit } = useFormSubmit();

  return (
    <Tile color="navy">
      <h2>Help a child play</h2>
      <p>Under 18? Please ask a parent or guardian before giving.</p>

      <h3>Give money</h3>
      <div className="choices">
        {amounts.map((a) => (
          <Button
            key={a.label}
            variant={a === amount ? "primary" : "light"}
            aria-pressed={a === amount}
            onClick={() => setAmount(a)}
          >
            {a.label}
          </Button>
        ))}
      </div>
      {amount.url ? (
        <a
          className="btn btn-primary"
          href={amount.url}
          target="_blank"
          rel="noreferrer"
        >
          Donate money
        </a>
      ) : (
        <p>Online giving is coming soon.</p>
      )}

      <h3>Give games</h3>
      <form className="form" onSubmit={submit}>
        <input type="hidden" name="_subject" value="Game pledge" />
        <FormField label="Item" name="item" as="select">
          {items.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </FormField>
        <FormField label="Your name" name="name" required />
        <FormField label="Email" name="email" type="email" required />
        <Button type="submit" disabled={status === "sending"}>
          Pledge a game
        </Button>
        <p role="status">
          {status === "sent" && "Thank you. We will email you about delivery."}
          {status === "error" &&
            "Your pledge was not sent. Please try again later."}
        </p>
      </form>
    </Tile>
  );
}
