import { useFavourites } from "../context/FavouritesContext";

function Favourites() {
  const { favourites, removeFavourite } = useFavourites();

  return (
    <div>
      <h2>Saved Recipes: {favourites.length}</h2>

      {favourites.length === 0 ? (
        <p>No saved recipes yet</p>
      ) : (
        favourites.map((r) => (
          <div key={r.idMeal}>
            <h3>{r.strMeal}</h3>
            <button onClick={() => removeFavourite(r.idMeal)}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Favourites;