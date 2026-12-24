export default function PartnerCard({ name, logo }) {
  return (
    <figure className="partner">
      <div>{logo && <img src={logo} alt="" />}</div>
      <figcaption>{name}</figcaption>
    </figure>
  );
}
