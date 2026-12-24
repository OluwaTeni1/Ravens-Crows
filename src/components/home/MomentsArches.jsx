import Tile from "../ui/Tile";
import Button from "../ui/Button";
import SectionTitle from "../ui/SectionTitle";
import { gallery } from "../../data/gallery";

export default function MomentsArches() {
  return (
    <Tile className="span-6">
      <SectionTitle action={<Button to="/gallery">See more</Button>}>
        Moments
      </SectionTitle>
      <div className="arches">
        {gallery
          .slice(0, 5)
          .map((p) =>
            p.src ? (
              <img key={p.id} src={p.src} alt={p.alt} />
            ) : (
              <span key={p.id} />
            )
          )}
      </div>
    </Tile>
  );
}
