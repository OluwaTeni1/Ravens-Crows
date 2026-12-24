import { Link, NavLink, useLocation } from "react-router-dom";
import { menu } from "../../data/menu";

export default function Sidebar() {
  const { pathname } = useLocation();
  const active = menu.findIndex((m) =>
    m.to === "/" ? pathname === "/" : pathname.startsWith(m.to)
  );

  return (
    <aside className="side">
      <Link to="/" className="brand">
        <img src="src/assets/images/logo-1.png" alt="Ravens and Crows" />
        <span>Ravens & Crows</span>
      </Link>

      <nav style={{ "--i": active }}>
        {active >= 0 && (
          <span className="marker">
            <span key={active} />
          </span>
        )}
        {menu.map((m) => (
          <NavLink key={m.to} to={m.to} end={m.to === "/"}>
            <b aria-hidden="true">{m.piece + "\uFE0E"}</b>
            <span>{m.label}</span>
          </NavLink>
        ))}
      </nav>

      <Link to="/contact" className="donate">
        Donate
      </Link>
    </aside>
  );
}
