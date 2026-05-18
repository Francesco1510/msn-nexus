import { NavLink } from "react-router-dom";

export default function Navbar() {

  return (
    <nav className="navbar">

      <NavLink
        to="/"
        className="logo"
      >
        MSN Nexus Desk
      </NavLink>


      <div className="nav-links">

        <NavLink to="/">
          Home
        </NavLink>

        <NavLink to="/tech">
          Tech
        </NavLink>

        <NavLink to="/investors">
          Investors
        </NavLink>

        <NavLink to="/demo">
          Demo
        </NavLink>

        <NavLink to="/about">
          About Us
        </NavLink>

      </div>

    </nav>
  );
}