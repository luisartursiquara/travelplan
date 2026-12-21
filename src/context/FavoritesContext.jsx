
import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('travelplan-favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      'travelplan-favorites',
      JSON.stringify(favorites)
    );
  }, [favorites]);

  function addFavorite(destination) {
    setFavorites(previous => {
      if (previous.some(item => item.id === destination.id)) {
        return previous;
      }

      return [...previous, destination];
    });
  }

  function removeFavorite(id) {
    setFavorites(previous =>
      previous.filter(item => item.id !== id)
    );
  }

  function isFavorite(id) {
    return favorites.some(item => item.id === id);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
