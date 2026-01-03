import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import type { Product } from "../../types/product";

export const selectFavorites = (state: RootState) => state.favorites.items;

export const selectIsFavorite = createSelector(
  [selectFavorites],
  (favorites) => (id: number) =>
    favorites.some((item: Product) => item.id === id)
);
