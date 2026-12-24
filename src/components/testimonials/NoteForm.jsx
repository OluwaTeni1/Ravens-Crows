import Tile from "../ui/Tile";
import Button from "../ui/Button";
import FormField from "../ui/FormField";
import useFormSubmit from "../../hooks/useFormSubmit";

export default function NoteForm() {
  const { status, submit } = useFormSubmit();

  return (
    <Tile color="sky">
      <h2>Add a note</h2>
      <form className="form" onSubmit={submit}>
        <FormField label="First name" name="name" required />
        <FormField
          label="Your note"
          name="note"
          as="textarea"
          rows="4"
          maxLength="300"
          required
        />
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send note"}
        </Button>
        <p role="status">
          {status === "sent" &&
            "Thank you. Your note will appear after review."}
          {status === "error" &&
            "Your note was not sent. Please try again later."}
        </p>
      </form>
    </Tile>
  );
}
