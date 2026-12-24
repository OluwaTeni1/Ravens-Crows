import FounderFeature from "../components/people/FounderFeature";
import StaffCarousel from "../components/people/StaffCarousel";
import PartnerCard from "../components/people/PartnerCard";
import { about } from "../data/about";
import { partners } from "../data/partners";

export default function About() {
  return (
    <div className="page">
      <section className="band band-navy">
        <h1>{about.title}</h1>
        <p className="lead">{about.text}</p>
        <div className="trio">
          {["mission", "vision", "strategy"].map((k) => (
            <div key={k}>
              <h3>{k[0].toUpperCase() + k.slice(1)}</h3>
              <p>{about[k]}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band band-sky">
        <FounderFeature />
      </section>
      {/* <section className="band band-white">
        <h2>Staff</h2>
        <StaffCarousel />
      </section>
      <section className="band band-orange">
        <h2>Partners</h2>
        <div className="partners">
          {partners.map((p) => (
            <PartnerCard key={p.id} {...p} />
          ))}
        </div>
      </section> */}
    </div>
  );
}
