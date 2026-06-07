import { createContext, useContext, useState } from "react";

const FavouritesContext = createContext();

const defaultUser = {
  name: "Alice",
};

export const FavouritesProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (recipe) => {
    setFavourites((prev) => {
      const exists = prev.some((r) => r.idMeal === recipe.idMeal);
      if (exists) return prev;
      return [...prev, recipe];
    });
  };

  const removeFavourite = (idMeal) => {
    setFavourites((prev) =>
      prev.filter((r) => r.idMeal !== idMeal)
    );
  };

  return (
    <FavouritesContext.Provider
      value={{
        favourites,
        addFavourite,
        removeFavourite,
        user: defaultUser,
      }}
    >
      {children}
    </FavouritesContext.Provider>
  );
};

export const useFavourites = () => {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error("useFavourites must be used inside Provider");
  }
  return context;
};