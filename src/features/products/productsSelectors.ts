import type { RootState } from "../../app/store";


export const selectProducts = (state: RootState) => state.products.items;
export const selectProductsStatus = (state: RootState) => state.products.status;
export const selectSelectedProduct = (state: RootState) =>
  state.products.selectedProduct;
