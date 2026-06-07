import styles from "./RecipeCard.module.css";

function RecipeCard({ recipe, addFavourite, favourites }) {
  const isSaved = favourites.some(
    (r) => r.idMeal === recipe.idMeal
  );

  return (
    <div className={styles.card}>
      <img src={recipe.strMealThumb} />

      <h3>{recipe.strMeal}</h3>
      <p>{recipe.strCategory}</p>
      <p>{recipe.strArea}</p>

      {isSaved ? (
        <span>Saved</span>
      ) : (
        <button onClick={() => addFavourite(recipe)}>
          Add to Favourites
        </button>
      )}
    </div>
  );
}

export default RecipeCard;