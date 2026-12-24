import { contact } from "../../data/contact";

export default function Footer() {
  return (
    <footer className="footer">
      <h2>Ravens and Crows</h2>
      <p>{contact.email}</p>
      <p>{contact.phone}</p>
      <div>
        {contact.socials.map((s) =>
          s.url ? (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ) : (
            <span key={s.label}>{s.label}</span>
          )
        )}
      </div>
    </footer>
  );
}
