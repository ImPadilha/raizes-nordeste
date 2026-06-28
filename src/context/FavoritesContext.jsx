import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

const FAVORITES_KEY = "raizes_favorites";

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem(FAVORITES_KEY);

    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  function saveFavorites(updatedFavorites) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
    setFavorites(updatedFavorites);
  }

  function addFavorite(product) {
    const alreadyFavorite = favorites.some((item) => item.id === product.id);

    if (alreadyFavorite) {
      return;
    }

    saveFavorites([...favorites, product]);
  }

  function removeFavorite(productId) {
    const updatedFavorites = favorites.filter((item) => item.id !== productId);
    saveFavorites(updatedFavorites);
  }

  function toggleFavorite(product) {
    const alreadyFavorite = favorites.some((item) => item.id === product.id);

    if (alreadyFavorite) {
      removeFavorite(product.id);
      return;
    }

    addFavorite(product);
  }

  function isFavorite(productId) {
    return favorites.some((item) => item.id === productId);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}