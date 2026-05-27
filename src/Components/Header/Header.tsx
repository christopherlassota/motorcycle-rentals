import { NavLink } from "react-router-dom";
import "./Header.scss";

const Header = () => {
  return (
    <header className="header">
      <NavLink className="header__brand" to="/">
        Ana&apos;s Adventures
      </NavLink>
      <nav className="header__nav" aria-label="Primary navigation">
        <NavLink className="header__link" to="/">
          Motorcycle Rentals
        </NavLink>
        <NavLink className="header__link header__link--secondary" to="/the-dondon-adventure">
          The Dondon Adventure
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
