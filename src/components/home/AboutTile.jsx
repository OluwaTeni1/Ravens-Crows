import Tile from "../ui/Tile";
import Button from "../ui/Button";
import { about } from "../../data/about";
import { trimText } from "../../utils/trimText";

export default function AboutTile() {
  return (
    <Tile color="navy" className="span-6">
      <h2>{about.title}</h2>
      <p>{trimText(about.text)}</p>
      <Button to="/about">Learn more</Button>
    </Tile>
  );
}
