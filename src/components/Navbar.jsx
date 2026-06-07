import { NavLink } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";
import styles from "./Navbar.module.css";

function Navbar() {
  const { favourites } = useFavourites();

  return (
    <nav className={styles.nav}>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/recipes">Recipes</NavLink>

      <NavLink to="/favourites">
        Favourites
        {favourites.length > 0 && (
          <span className={styles.badge}>
            {favourites.length}
          </span>
        )}
      </NavLink>
    </nav>
  );
}

export default Navbar;