

import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header>
      <nav>
        <NavLink to="/">Översikt</NavLink>
        <NavLink to="/sok">Sök</NavLink>
        <NavLink to="/samling">Min favoriter</NavLink>
      </nav>
    </header>
  )};

export default Header;