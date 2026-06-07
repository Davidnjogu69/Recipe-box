import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import { useFavourites } from "../context/FavouritesContext";

function Recipes() {
  const { addFavourite, favourites } = useFavourites();

  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          "https://www.themealdb.com/api/json/v1/1/search.php?s="
        );

        const data = await res.json();
        setRecipes(data.meals || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const filtered = recipes.filter((r) =>
    r.strMeal.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading recipes...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <input
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p>No recipes found</p>
      ) : (
        filtered.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            addFavourite={addFavourite}
            favourites={favourites}
          />
        ))
      )}
    </div>
  );
}

export default Recipes;