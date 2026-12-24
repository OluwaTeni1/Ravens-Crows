export default function Tile({ color = "white", className = "", children }) {
  return (
    <section className={`tile tile-${color} ${className}`}>{children}</section>
  );
}
