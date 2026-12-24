import { Link, NavLink } from "react-router-dom";
import { menu } from "../../data/menu";

export default function MobileNav() {
  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">
          <img src="/logo.svg" alt="" />
          <span>Ravens and Crows</span>
        </Link>
        <Link to="/contact" className="donate">
          Donate
        </Link>
      </header>

      <nav className="tabbar">
        {menu.map((m) => (
          <NavLink key={m.to} to={m.to} end={m.to === "/"}>
            <b aria-hidden="true">{m.piece + "\uFE0E"}</b>
            <span>{m.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
