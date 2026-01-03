import { createSlice } from "@reduxjs/toolkit";
import { fetchProducts, fetchProductById } from "./productsThunks";
import type { Product } from "../../types/product";

export interface ProductsState {
  items: Product[];
  selectedProduct: Product | null;
  status: "idle" | "loading" | "failed";
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  selectedProduct: null,
  status: "idle",
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearSelectedProduct(state) {
      state.selectedProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch all
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "idle";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      // fetch single
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;
      });
  },
});

export const { clearSelectedProduct } = productsSlice.actions;
export default productsSlice.reducer;
