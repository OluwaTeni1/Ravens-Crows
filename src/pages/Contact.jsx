import ContactForm from "../components/contact/ContactForm";
import DonatePanel from "../components/contact/DonatePanel";
import { contact } from "../data/contact";

export default function Contact() {
  return (
    <div className="contact">
      <div className="page">
        <h1>Write to us</h1>
        <ContactForm />
        <p>
          {contact.phone} / {contact.whatsapp} / {contact.email} /{" "}
          {contact.address}
        </p>
      </div>
      <DonatePanel />
    </div>
  );
}
