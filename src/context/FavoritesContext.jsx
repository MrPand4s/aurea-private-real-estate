import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { FavoritesRepository } from "../services/favoritesRepository.js";
import { useToast } from "./ToastContext.jsx";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [comparisonList, setComparisonList] = useState([]);
  const { addToast } = useToast();

  useEffect(() => {
    setFavorites(FavoritesRepository.getFavorites());
  }, []);

  const toggleFavorite = useCallback(
    (id, title = "Imóvel") => {
      const isNowFav = FavoritesRepository.toggleFavorite(id);
      setFavorites(FavoritesRepository.getFavorites());
      if (isNowFav) {
        addToast(`“${title}” adicionado aos seus favoritos.`);
      } else {
        addToast(`“${title}” removido dos favoritos.`, "info");
      }
      return isNowFav;
    },
    [addToast]
  );

  const isFavorite = useCallback(
    (id) => {
      return favorites.includes(id);
    },
    [favorites]
  );

  const addToComparison = useCallback(
    (property) => {
      if (!property) return;
      if (comparisonList.some((p) => p.id === property.id)) {
        addToast("Imóvel já incluído na comparação.", "info");
        return;
      }
      if (comparisonList.length >= 3) {
        addToast("Você pode comparar no máximo 3 propriedades simultaneamente.", "info");
        return;
      }
      setComparisonList((prev) => {
        const next = [...prev, property];
        addToast(`“${property.title}” adicionado à comparação (${next.length}/3).`);
        return next;
      });
    },
    [comparisonList, addToast]
  );

  const removeFromComparison = useCallback((id) => {
    setComparisonList((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clearComparison = useCallback(() => {
    setComparisonList([]);
  }, []);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoritesCount: favorites.length,
        toggleFavorite,
        isFavorite,
        comparisonList,
        addToComparison,
        removeFromComparison,
        clearComparison
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }
  return ctx;
}
