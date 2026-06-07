import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

function Home() {
  const { favourites, user } = useFavourites();

  return (
    <div>
      <h1>Welcome, {user.name}</h1>

      <p>You have {favourites.length} saved recipes</p>

      <Link to="/recipes">Go to Recipes</Link>
      <br />
      <Link to="/favourites">View Favourites</Link>
    </div>
  );
}

export default Home;