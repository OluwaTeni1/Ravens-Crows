export default function NoteCard({ quote, name, relationship }) {
  return (
    <figure className="note">
      <blockquote>“{quote}”</blockquote>
      <figcaption>
        {name}, {relationship}
      </figcaption>
    </figure>
  );
}
