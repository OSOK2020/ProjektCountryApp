import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {

  const { favorites } = useContext(FavoritesContext);
  
  return (
    <header>
      <nav>
        <NavLink to="/">Översikt</NavLink>
        <NavLink to="/min-samling">Mina favoriter ({favorites.length})</NavLink>
      </nav>
    </header>
  )};

export default Header;