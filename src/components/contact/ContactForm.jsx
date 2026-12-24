import Button from "../ui/Button";
import FormField from "../ui/FormField";
import useFormSubmit from "../../hooks/useFormSubmit";

export default function ContactForm() {
  const { status, submit } = useFormSubmit();

  return (
    <form className="form" onSubmit={submit}>
      <input type="hidden" name="_subject" value="Website message" />
      <FormField label="Your name" name="name" required />
      <FormField label="Email" name="email" type="email" required />
      <FormField label="I am a" name="type" as="select">
        <option>Parent</option>
        <option>Teenager</option>
        <option>School</option>
        <option>Partner</option>
        <option>Other</option>
      </FormField>
      <FormField
        label="Message"
        name="message"
        as="textarea"
        rows="5"
        required
      />
      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </Button>
      <p role="status">
        {status === "sent" && "Your message has been sent."}
        {status === "error" &&
          "Your message was not sent. Please try again later."}
      </p>
    </form>
  );
}
