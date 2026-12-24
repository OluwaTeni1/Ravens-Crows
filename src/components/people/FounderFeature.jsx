import { founder } from "../../data/founder";

export default function FounderFeature() {
  return (
    <section className="founder">
      {founder.photo ? (
        <img className="portrait" src={founder.photo} alt={founder.name} />
      ) : (
        <div className="portrait" />
      )}
      <div>
        <h2>{founder.name}</h2>
        <blockquote>“{founder.message}”</blockquote>
        <p>{founder.role}</p>
      </div>
    </section>
  );
}
