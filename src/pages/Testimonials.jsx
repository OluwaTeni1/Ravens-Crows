import NoteCard from "../components/testimonials/NoteCard";
import NoteForm from "../components/testimonials/NoteForm";
import { stories, testimonials } from "../data/testimonials";

export default function Testimonials() {
  return (
    <div className="page">
      <h1>Lives we've touched</h1>
      <div className="stories">
        {stories.map((s) => (
          <article key={s.id} className="story">
            {s.photo ? <img src={s.photo} alt={s.name} /> : <div />}
            <h3>{s.name}</h3>
            <p>{s.achievement}</p>
          </article>
        ))}
      </div>
      <h2>What students say</h2>
      <div className="notes">
        {testimonials.map((t) => (
          <NoteCard key={t.id} {...t} />
        ))}
      </div>
      <NoteForm />
    </div>
  );
}
