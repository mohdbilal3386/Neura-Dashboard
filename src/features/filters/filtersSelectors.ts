import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import { selectProducts } from "../products/productsSelectors";
import type { Product } from "../../types/product";

export const selectFilters = (state: RootState) => state.filters;

export const selectFilteredProducts = createSelector(
  [selectProducts, selectFilters],
  (products, filters) => {
    let result = products;

    // search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter((p: Product) =>
        p.title.toLowerCase().includes(searchLower)
      );
    }

    // category
    if (filters.category) {
      result = result.filter((p: Product) => p.category === filters.category);
    }

    // sort
    result = [...result].sort((a, b) =>
      filters.sort === "asc" ? a.price - b.price : b.price - a.price
    );

    return result;
  }
);
