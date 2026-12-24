import FounderFeature from "../components/people/FounderFeature";
import StaffCarousel from "../components/people/StaffCarousel";
import PartnerCard from "../components/people/PartnerCard";
import { partners } from "../data/partners";

export default function People() {
  return (
    <div className="page">
      <h1>The people behind the flock</h1>
      <FounderFeature />
      <h2>Staff</h2>
      <StaffCarousel />
      <h2>Partners</h2>
      <div className="partners">
        {partners.map((p) => (
          <PartnerCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}
